import React, { useState, useEffect } from 'react';
import {
  NotebookPen,
  Lock,
  Plus,
  Trash2,
  Pencil,
  Check,
  X,
  Sparkles,
  CalendarClock,
} from 'lucide-react';

export interface JournalEntry {
  id: string;
  text: string;
  tag?: string;
  createdAt: string;
  updatedAt?: string;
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

function loadJournalEntries(): JournalEntry[] {
  try {
    const raw = localStorage.getItem(JOURNAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is JournalEntry =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as JournalEntry).id === 'string' &&
        typeof (item as JournalEntry).text === 'string' &&
        typeof (item as JournalEntry).createdAt === 'string'
    );
  } catch {
    return [];
  }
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
  const [entries, setEntries] = useState<JournalEntry[]>(() => loadJournalEntries());
  const [noteText, setNoteText] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState<string>('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota or privacy-mode errors gracefully
    }
  }, [entries]);

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = noteText.trim();
    if (!trimmed) return;

    const newEntry: JournalEntry = {
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      text: trimmed,
      tag: selectedTag || undefined,
      createdAt: new Date().toISOString(),
    };

    setEntries((prev) => [newEntry, ...prev]);
    setNoteText('');
    setSelectedTag('');
  };

  const handleStartEdit = (entry: JournalEntry) => {
    setEditingId(entry.id);
    setEditingText(entry.text);
    setConfirmDeleteId(null);
  };

  const handleSaveEdit = (id: string) => {
    const trimmed = editingText.trim();
    if (!trimmed) return;

    setEntries((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, text: trimmed, updatedAt: new Date().toISOString() }
          : item
      )
    );
    setEditingId(null);
    setEditingText('');
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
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
          <Lock className="w-3.5 h-3.5 text-sky-600" />
          <span>{entries.length} {entries.length === 1 ? 'note' : 'notes'} saved on device</span>
        </div>
      </div>

      {/* Private Local-Only Notice */}
      <div className="bg-sky-50/80 rounded-2xl p-3.5 sm:p-4 border border-sky-200/70 flex items-start gap-3 text-xs sm:text-sm text-sky-950">
        <Lock className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <span className="font-bold">Private to your browser: </span>
          Your notes stay saved locally on this device using browser storage (<code className="font-mono text-[11px] bg-white/70 px-1.5 py-0.5 rounded">localStorage</code>) and are never uploaded or shared.
        </p>
      </div>

      {/* Quick Note Composer */}
      <form
        onSubmit={handleAddEntry}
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
          <div className="text-[11px] font-semibold text-slate-500">
            Optional tag:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {MOMENT_TAGS.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(active ? '' : tag)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all border ${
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
          <span className="text-[11px] text-slate-400">
            {noteText.length}/2000 characters
          </span>
          <button
            type="submit"
            disabled={!noteText.trim()}
            className="px-5 py-2.5 rounded-full bg-sky-600 hover:bg-sky-700 disabled:bg-sky-300 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Save Private Note</span>
          </button>
        </div>
      </form>

      {/* Saved Entries Timeline or Friendly Prompt Starters */}
      {entries.length === 0 ? (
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
                      {entry.updatedAt && (
                        <span className="text-[10px] text-slate-400 italic">(edited)</span>
                      )}
                      {entry.tag && (
                        <span className="px-2.5 py-0.5 rounded-full bg-sky-100/80 border border-sky-200/70 text-[10px] font-bold text-sky-900">
                          {entry.tag}
                        </span>
                      )}
                    </div>

                    {!isEditing && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleStartEdit(entry)}
                          className="p-1.5 rounded-full text-slate-400 hover:text-sky-700 hover:bg-sky-50 transition-colors"
                          aria-label="Edit note"
                          title="Edit note"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>

                        {isConfirmingDelete ? (
                          <div className="inline-flex items-center gap-1 bg-rose-50 border border-rose-200 rounded-full px-2 py-0.5">
                            <button
                              type="button"
                              onClick={() => handleDeleteEntry(entry.id)}
                              className="text-[11px] font-bold text-rose-700 hover:text-rose-900 px-1.5 py-0.5"
                            >
                              Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="text-[11px] font-medium text-slate-500 hover:text-slate-700 px-1.5 py-0.5"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(entry.id)}
                            className="p-1.5 rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                            aria-label="Delete note"
                            title="Delete note"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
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
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Cancel</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveEdit(entry.id)}
                          disabled={!editingText.trim()}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-sky-600 hover:bg-sky-700 disabled:bg-sky-300 text-white text-xs font-semibold transition-colors"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Save</span>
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
