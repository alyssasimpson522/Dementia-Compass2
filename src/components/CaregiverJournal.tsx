import React, { useState, useEffect, useRef } from 'react';
import {
  NotebookPen,
  Lock,
  Cloud,
  LogIn,
  Plus,
  Trash2,
  Pencil,
  Check,
  X,
  Sparkles,
  CalendarClock,
  Loader2,
  ExternalLink,
} from 'lucide-react';
import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useAuth } from '../contexts/AuthContext';

export interface JournalEntry {
  id: string;
  text: string;
  tag?: string;
  createdAt: string;
  updatedAt?: string;
  isEdited?: boolean;
  sortMs?: number;
}

const JOURNAL_STORAGE_KEY = 'gentleclarity_caregiver_journal';

const MOMENT_TAGS = [
  'Calm Moment',
  'Physical Clue',
  'Evening / Sundowning',
  'Communication Win',
  'Question for Doctor',
];

const QUICK_PROMPTS = [
  'Noticed restlessness around late afternoon; closing blinds and offering a warm drink helped...',
  'During care today, slowing down and giving one step at a time made things calmer...',
  'Possible physical trigger to watch or ask the doctor about:',
];

function toSafeEntryId(rawId?: string): string {
  const cleaned = (rawId || '')
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 128);
  if (cleaned.length >= 1) return cleaned;
  return `note_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function loadLocalJournalEntries(): JournalEntry[] {
  try {
    const raw = localStorage.getItem(JOURNAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is JournalEntry =>
          typeof item === 'object' &&
          item !== null &&
          typeof (item as JournalEntry).id === 'string' &&
          typeof (item as JournalEntry).text === 'string' &&
          typeof (item as JournalEntry).createdAt === 'string'
      )
      .map((item) => ({
        ...item,
        isEdited: Boolean(item.updatedAt && item.updatedAt !== item.createdAt),
        sortMs: Date.parse(item.createdAt) || 0,
      }));
  } catch {
    return [];
  }
}

function timestampToMs(value: unknown, fallbackIso?: string): number {
  if (value instanceof Timestamp) {
    return value.toMillis();
  }
  if (
    typeof value === 'object' &&
    value !== null &&
    'toMillis' in value &&
    typeof (value as { toMillis: () => number }).toMillis === 'function'
  ) {
    return (value as { toMillis: () => number }).toMillis();
  }
  if (typeof fallbackIso === 'string') {
    const parsed = Date.parse(fallbackIso);
    if (!Number.isNaN(parsed)) return parsed;
  }
  return Date.now();
}

function formatEntryDate(iso: string): string {
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return 'Saved note';
    return date.toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return 'Saved note';
  }
}

export const CaregiverJournal: React.FC = () => {
  const {
    user,
    isAuthReady,
    isProfileReady,
    isSigningIn,
    isEmbeddedFrame,
    signInWithGoogle,
  } = useAuth();

  const [localEntries, setLocalEntries] = useState<JournalEntry[]>(() =>
    loadLocalJournalEntries()
  );
  const [cloudEntries, setCloudEntries] = useState<JournalEntry[]>([]);
  const [isCloudLoading, setIsCloudLoading] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [fatalError, setFatalError] = useState<Error | null>(null);

  const [noteText, setNoteText] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState<string>('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const migrationInFlightUidRef = useRef<string | null>(null);

  // Persist localEntries ONLY when user is signed out
  useEffect(() => {
    if (!isAuthReady || user) return;
    try {
      const serializable = localEntries.map(({ id, text, tag, createdAt, updatedAt }) => ({
        id,
        text,
        ...(tag ? { tag } : {}),
        createdAt,
        ...(updatedAt ? { updatedAt } : {}),
      }));
      localStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(serializable));
    } catch {
      // Ignore storage quota or privacy-mode errors gracefully
    }
  }, [localEntries, isAuthReady, user]);

  // Reset cloud state & reload local state whenever user signs out
  useEffect(() => {
    if (!isAuthReady) return;
    if (!user) {
      migrationInFlightUidRef.current = null;
      setCloudEntries([]);
      setIsCloudLoading(false);
      setLocalEntries(loadLocalJournalEntries());
    }
  }, [isAuthReady, user]);

  // Migrate any local entries into Firestore & subscribe to live cloud journal entries
  useEffect(() => {
    if (!isAuthReady || !user || !isProfileReady) return;

    let isCancelled = false;
    setIsCloudLoading(true);
    const collectionPath = `users/${user.uid}/journalEntries`;

    const migrateLocalEntriesToCloud = async () => {
      if (migrationInFlightUidRef.current === user.uid) return;
      const pendingLocal = loadLocalJournalEntries();
      if (pendingLocal.length === 0) return;

      migrationInFlightUidRef.current = user.uid;
      try {
        for (const item of pendingLocal) {
          if (isCancelled) return;
          const trimmedText = item.text.trim().slice(0, 2000);
          if (!trimmedText) continue;

          const safeId = toSafeEntryId(item.id);
          const entryPath = `${collectionPath}/${safeId}`;
          const entryRef = doc(db, 'users', user.uid, 'journalEntries', safeId);

          try {
            const existingSnap = await getDoc(entryRef);
            if (existingSnap.exists()) continue;

            const payload: Record<string, unknown> = {
              userId: user.uid,
              text: trimmedText,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            };
            const cleanTag = item.tag?.trim().slice(0, 60);
            if (cleanTag) {
              payload.tag = cleanTag;
            }
            const recordedIso = item.createdAt?.trim().slice(0, 64);
            if (recordedIso) {
              payload.recordedAt = recordedIso;
            }

            await setDoc(entryRef, payload);
          } catch (err) {
            handleFirestoreError(err, OperationType.CREATE, entryPath);
          }
        }

        if (!isCancelled) {
          try {
            localStorage.removeItem(JOURNAL_STORAGE_KEY);
          } catch {
            // Ignore localStorage removal error
          }
          setLocalEntries([]);
        }
      } catch (formattedErr) {
        migrationInFlightUidRef.current = null;
        if (!isCancelled) {
          setFatalError(
            formattedErr instanceof Error
              ? formattedErr
              : new Error(String(formattedErr))
          );
        }
      }
    };

    void migrateLocalEntriesToCloud();

    const entriesQuery = query(
      collection(db, 'users', user.uid, 'journalEntries'),
      where('userId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(
      entriesQuery,
      (snapshot) => {
        if (isCancelled) return;
        const mapped: JournalEntry[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data() as {
            text?: string;
            tag?: string;
            recordedAt?: string;
            createdAt?: unknown;
            updatedAt?: unknown;
          };
          const createdMs = timestampToMs(data.createdAt, data.recordedAt);
          const updatedMs = timestampToMs(data.updatedAt, data.recordedAt);
          const sortMs = data.recordedAt
            ? Date.parse(data.recordedAt) || createdMs
            : createdMs;
          const displayIso =
            data.recordedAt || new Date(createdMs).toISOString();

          return {
            id: docSnap.id,
            text: typeof data.text === 'string' ? data.text : '',
            tag: typeof data.tag === 'string' && data.tag ? data.tag : undefined,
            createdAt: displayIso,
            updatedAt:
              updatedMs - createdMs > 2000
                ? new Date(updatedMs).toISOString()
                : undefined,
            isEdited: updatedMs - createdMs > 2000,
            sortMs,
          };
        });

        mapped.sort((a, b) => (b.sortMs || 0) - (a.sortMs || 0));
        setCloudEntries(mapped);
        setIsCloudLoading(false);
      },
      (err) => {
        setIsCloudLoading(false);
        try {
          handleFirestoreError(err, OperationType.LIST, collectionPath);
        } catch (formattedErr) {
          if (!isCancelled) {
            setFatalError(
              formattedErr instanceof Error
                ? formattedErr
                : new Error(String(formattedErr))
            );
          }
        }
      }
    );

    return () => {
      isCancelled = true;
      unsubscribe();
    };
  }, [isAuthReady, user, isProfileReady]);

  if (fatalError) {
    throw fatalError;
  }

  const entries = user ? cloudEntries : localEntries;
  const isWaitingForCloud = Boolean(user && (!isProfileReady || isCloudLoading));

  const handleAddEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = noteText.trim().slice(0, 2000);
    if (!trimmed) return;

    const cleanTag = selectedTag.trim().slice(0, 60);
    const nowIso = new Date().toISOString();
    const newId = toSafeEntryId(
      `note_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
    );

    if (user) {
      if (!isProfileReady || isSaving) return;
      setIsSaving(true);
      const entryPath = `users/${user.uid}/journalEntries/${newId}`;
      try {
        const payload: Record<string, unknown> = {
          userId: user.uid,
          text: trimmed,
          recordedAt: nowIso,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (cleanTag) {
          payload.tag = cleanTag;
        }
        await setDoc(doc(db, 'users', user.uid, 'journalEntries', newId), payload);
        setNoteText('');
        setSelectedTag('');
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.CREATE, entryPath);
        } catch (formattedErr) {
          setFatalError(
            formattedErr instanceof Error
              ? formattedErr
              : new Error(String(formattedErr))
          );
        }
      } finally {
        setIsSaving(false);
      }
      return;
    }

    const newEntry: JournalEntry = {
      id: newId,
      text: trimmed,
      tag: cleanTag || undefined,
      createdAt: nowIso,
      isEdited: false,
      sortMs: Date.now(),
    };

    setLocalEntries((prev) => [newEntry, ...prev]);
    setNoteText('');
    setSelectedTag('');
  };

  const handleStartEdit = (entry: JournalEntry) => {
    setEditingId(entry.id);
    setEditingText(entry.text);
    setConfirmDeleteId(null);
  };

  const handleSaveEdit = async (id: string) => {
    const trimmed = editingText.trim().slice(0, 2000);
    if (!trimmed) return;

    if (user) {
      if (!isProfileReady || isSaving) return;
      setIsSaving(true);
      const entryPath = `users/${user.uid}/journalEntries/${id}`;
      try {
        await updateDoc(doc(db, 'users', user.uid, 'journalEntries', id), {
          text: trimmed,
          updatedAt: serverTimestamp(),
        });
        setEditingId(null);
        setEditingText('');
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.UPDATE, entryPath);
        } catch (formattedErr) {
          setFatalError(
            formattedErr instanceof Error
              ? formattedErr
              : new Error(String(formattedErr))
          );
        }
      } finally {
        setIsSaving(false);
      }
      return;
    }

    setLocalEntries((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              text: trimmed,
              updatedAt: new Date().toISOString(),
              isEdited: true,
            }
          : item
      )
    );
    setEditingId(null);
    setEditingText('');
  };

  const handleDeleteEntry = async (id: string) => {
    if (user) {
      if (!isProfileReady || isSaving) return;
      setIsSaving(true);
      const entryPath = `users/${user.uid}/journalEntries/${id}`;
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'journalEntries', id));
        setConfirmDeleteId(null);
        if (editingId === id) {
          setEditingId(null);
          setEditingText('');
        }
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.DELETE, entryPath);
        } catch (formattedErr) {
          setFatalError(
            formattedErr instanceof Error
              ? formattedErr
              : new Error(String(formattedErr))
          );
        }
      } finally {
        setIsSaving(false);
      }
      return;
    }

    setLocalEntries((prev) => prev.filter((item) => item.id !== id));
    setConfirmDeleteId(null);
    if (editingId === id) {
      setEditingId(null);
      setEditingText('');
    }
  };

  return (
    <div className="bg-gradient-to-b from-white/95 via-sky-50/30 to-blue-50/20 rounded-[1.75rem] sm:rounded-[2.5rem] border border-sky-100/80 p-4 sm:p-9 shadow-sm shadow-sky-100/50 space-y-5 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-sky-100/70 border border-sky-200/60 text-xs font-semibold text-sky-800 mb-2 shadow-2xs">
            <NotebookPen className="w-3.5 h-3.5 text-sky-600" />
            <span>Private Caregiver Journal</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
            Daily Behavior & Care Notes
          </h2>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            Jot down quick daily observations—patterns, times of day, what helped bring calm, or questions you want to share with a doctor.
          </p>
        </div>

        <div className="self-start inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/90 border border-sky-200/80 text-xs font-semibold text-sky-900 shadow-2xs shrink-0">
          {user ? (
            <Cloud className="w-3.5 h-3.5 text-sky-600" />
          ) : (
            <Lock className="w-3.5 h-3.5 text-sky-600" />
          )}
          <span>
            {entries.length} {entries.length === 1 ? 'note' : 'notes'}{' '}
            {user ? 'backed up' : 'saved on device'}
          </span>
        </div>
      </div>

      {/* Privacy & Cloud Backup Status Banner */}
      {user ? (
        <div className="bg-sky-50/90 rounded-2xl p-3.5 sm:p-4 border border-sky-200/80 flex items-start gap-3 text-xs sm:text-sm text-sky-950">
          <Cloud className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <span className="font-bold">Synced & backed up privately: </span>
            Your notes are safely saved to your Google account (
            <span className="font-semibold">
              {user.email || user.displayName || 'signed in'}
            </span>
            ) and stay private to only you across devices.
          </p>
        </div>
      ) : (
        <div className="bg-sky-50/80 rounded-2xl p-3.5 sm:p-4 border border-sky-200/70 space-y-2.5 text-xs sm:text-sm text-sky-950">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <Lock className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <span className="font-bold">Saved on this device only: </span>
                Your notes stay private in this browser. Sign in with Google anytime to back them up safely across phones or tablets.
              </p>
            </div>
            {isAuthReady && (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                disabled={isSigningIn}
                className="w-full sm:w-auto shrink-0 min-h-[42px] px-4 py-2 rounded-full bg-white hover:bg-sky-100/70 disabled:opacity-60 text-sky-900 border border-sky-300/80 text-xs font-semibold inline-flex items-center justify-center gap-2 shadow-2xs transition-all active:scale-95"
              >
                {isSigningIn ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-600" />
                ) : (
                  <LogIn className="w-3.5 h-3.5 text-sky-600" />
                )}
                <span>
                  {isSigningIn ? 'Signing in...' : 'Back Up with Google'}
                </span>
              </button>
            )}
          </div>
          {isEmbeddedFrame && (
            <div className="pt-2 border-t border-sky-200/60 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-sky-900">
              <span>
                Using the preview window? Google Sign-In works best in a full browser tab:
              </span>
              <a
                href={window.location.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:text-sky-900 underline underline-offset-2"
              >
                <span>Open App in New Tab</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>
      )}

      {/* Quick Note Composer */}
      <form
        onSubmit={(e) => void handleAddEntry(e)}
        className="bg-white/90 rounded-[1.5rem] sm:rounded-[2rem] border border-sky-100 shadow-sm shadow-sky-100/40 p-4 sm:p-6 space-y-4"
      >
        <div className="space-y-2">
          <label
            htmlFor="journal-note-input"
            className="block text-sm font-bold text-slate-800"
          >
            Add a quick observation for today
          </label>
          <textarea
            id="journal-note-input"
            rows={4}
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="What did you notice today? (e.g., time of day, possible trigger beneath the surface, or something calming that worked well...)"
            maxLength={2000}
            className="w-full px-4 py-3 rounded-2xl bg-sky-50/50 border border-sky-200/80 text-base sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:bg-white transition-all resize-y"
          />
        </div>

        {/* Optional Moment Tag Pills */}
        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-500">
            Optional tag:
          </div>
          <div className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap gap-1.5 pb-0.5">
            {MOMENT_TAGS.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(active ? '' : tag)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all active:scale-95 border ${
                    active
                      ? 'bg-sky-600 text-white border-sky-600 shadow-2xs'
                      : 'bg-sky-50/70 text-sky-900 border-sky-200/70 hover:bg-sky-100/80'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <span className="text-xs text-slate-400 tabular-nums">
            {noteText.length}/2000 characters
          </span>
          <button
            type="submit"
            disabled={
              !noteText.trim() ||
              isSaving ||
              (Boolean(user) && !isProfileReady)
            }
            className="w-full sm:w-auto min-h-[46px] px-5 py-2.5 rounded-full bg-sky-600 hover:bg-sky-700 disabled:bg-sky-300 text-white text-sm sm:text-xs font-semibold inline-flex items-center justify-center gap-2 shadow-xs transition-all active:scale-[0.98]"
          >
            {isSaving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
            <span>{isSaving ? 'Saving...' : 'Save Private Note'}</span>
          </button>
        </div>
      </form>

      {/* Saved Entries Timeline or Loading / Friendly Prompt Starters */}
      {isWaitingForCloud ? (
        <div className="bg-white/80 rounded-[2rem] border border-sky-100 p-8 flex flex-col items-center justify-center gap-3 text-center">
          <Loader2 className="w-6 h-6 text-sky-600 animate-spin" />
          <p className="text-sm font-medium text-slate-600">
            Loading your backed-up caregiver notes...
          </p>
        </div>
      ) : entries.length === 0 ? (
        <div className="bg-white/80 rounded-[2rem] border border-sky-100 p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-sky-900">
            <Sparkles className="w-4 h-4 text-sky-600" />
            <span>No notes yet — tap a starter below if you’d like inspiration:</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {QUICK_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setNoteText(prompt)}
                className="text-left p-3.5 rounded-2xl bg-sky-50/60 hover:bg-sky-100/70 border border-sky-100 hover:border-sky-300 text-xs text-slate-700 leading-relaxed transition-all"
              >
                “{prompt}”
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-3.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 px-1">
            Your Saved Observations ({entries.length})
          </h3>

          <div className="space-y-3">
            {entries.map((entry) => {
              const isEditing = editingId === entry.id;
              const isConfirmingDelete = confirmDeleteId === entry.id;

              return (
                <article
                  key={entry.id}
                  className="bg-white/90 rounded-[2rem] border border-sky-100/90 p-5 shadow-2xs space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                        <CalendarClock className="w-3.5 h-3.5 text-sky-600" />
                        <span>{formatEntryDate(entry.createdAt)}</span>
                      </span>
                      {entry.isEdited && (
                        <span className="text-[10px] text-slate-400 italic">
                          (edited)
                        </span>
                      )}
                      {entry.tag && (
                        <span className="px-2.5 py-0.5 rounded-full bg-sky-100/80 border border-sky-200/70 text-[10px] font-bold text-sky-900">
                          {entry.tag}
                        </span>
                      )}
                    </div>

                    {!isEditing && (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleStartEdit(entry)}
                          className="w-10 h-10 rounded-full text-slate-400 hover:text-sky-700 hover:bg-sky-50 flex items-center justify-center transition-all active:scale-95"
                          aria-label="Edit note"
                          title="Edit note"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>

                        {isConfirmingDelete ? (
                          <div className="inline-flex items-center gap-1 bg-rose-50 border border-rose-200 rounded-full px-2.5 py-1">
                            <button
                              type="button"
                              disabled={isSaving}
                              onClick={() => void handleDeleteEntry(entry.id)}
                              className="text-xs font-bold text-rose-700 hover:text-rose-900 px-2 py-1 disabled:opacity-50"
                            >
                              Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="text-xs font-medium text-slate-500 hover:text-slate-700 px-2 py-1"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(entry.id)}
                            className="w-10 h-10 rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition-all active:scale-95"
                            aria-label="Delete note"
                            title="Delete note"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="space-y-2.5">
                      <textarea
                        rows={3}
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        maxLength={2000}
                        className="w-full px-3.5 py-2.5 rounded-2xl bg-sky-50/60 border border-sky-300 text-base sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400"
                      />
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(null);
                            setEditingText('');
                          }}
                          className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-all active:scale-95"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Cancel</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleSaveEdit(entry.id)}
                          disabled={!editingText.trim() || isSaving}
                          className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full bg-sky-600 hover:bg-sky-700 disabled:bg-sky-300 text-white text-xs font-semibold transition-all active:scale-95"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{isSaving ? 'Saving...' : 'Save'}</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                      {entry.text}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
