import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  User as FirebaseUser,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import { PERSPECTIVE_DECODERS } from '../data/learningContent';

const DECODERS_STORAGE_KEY = 'gentleclarity_completed_decoders';
const VALID_DECODER_IDS = new Set(PERSPECTIVE_DECODERS.map((d) => d.id));

function sanitizeDecoderIds(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const valid: string[] = [];
  for (const item of raw) {
    if (
      typeof item === 'string' &&
      VALID_DECODER_IDS.has(item) &&
      !seen.has(item)
    ) {
      seen.add(item);
      valid.push(item);
    }
    if (valid.length >= 20) break;
  }
  return valid;
}

function loadLocalDecoders(): string[] {
  try {
    const raw = localStorage.getItem(DECODERS_STORAGE_KEY);
    if (!raw) return [];
    return sanitizeDecoderIds(JSON.parse(raw));
  } catch {
    return [];
  }
}

function saveLocalDecoders(ids: string[]) {
  try {
    localStorage.setItem(DECODERS_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage errors
  }
}

interface AuthContextValue {
  user: FirebaseUser | null;
  isAuthReady: boolean;
  isProfileReady: boolean;
  isSigningIn: boolean;
  isEmbeddedFrame: boolean;
  authError: string | null;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  completedDecoders: string[];
  toggleDecoderCompleted: (cardId: string) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isAuthReady, setIsAuthReady] = useState<boolean>(false);
  const [isProfileReady, setIsProfileReady] = useState<boolean>(false);
  const [isSigningIn, setIsSigningIn] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [fatalError, setFatalError] = useState<Error | null>(null);
  const [isEmbeddedFrame] = useState<boolean>(() => {
    try {
      return window.self !== window.top;
    } catch {
      return true;
    }
  });
  const [completedDecoders, setCompletedDecoders] = useState<string[]>(() =>
    loadLocalDecoders()
  );

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setIsAuthReady(true);
      if (!firebaseUser) {
        setIsProfileReady(false);
        setCompletedDecoders(loadLocalDecoders());
      }
    });
    return () => unsubscribe();
  }, []);

  // Persist local decoder progress when signed out
  useEffect(() => {
    if (isAuthReady && !user) {
      saveLocalDecoders(completedDecoders);
    }
  }, [completedDecoders, isAuthReady, user]);

  // Sync CaregiverProfile (/users/{uid}) & completedDecoders when signed in
  useEffect(() => {
    if (!isAuthReady || !user) return;

    let isCancelled = false;
    let unsubscribeSnapshot: (() => void) | null = null;
    const profilePath = `users/${user.uid}`;
    const profileRef = doc(db, 'users', user.uid);

    const initAndSubscribeProfile = async () => {
      try {
        const snap = await getDoc(profileRef);
        const localDecoders = loadLocalDecoders();
        const safeDisplayName = user.displayName
          ? user.displayName.trim().slice(0, 120)
          : undefined;
        const safeEmail = user.email ? user.email.trim().slice(0, 254) : undefined;

        if (!snap.exists()) {
          const initialPayload: Record<string, unknown> = {
            uid: user.uid,
            completedDecoders: localDecoders,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          if (safeDisplayName !== undefined) {
            initialPayload.displayName = safeDisplayName;
          }
          if (safeEmail !== undefined) {
            initialPayload.email = safeEmail;
          }
          try {
            await setDoc(profileRef, initialPayload);
          } catch (writeErr) {
            handleFirestoreError(writeErr, OperationType.CREATE, profilePath);
          }
        } else {
          const existingData = snap.data() as {
            completedDecoders?: unknown;
            displayName?: string;
            email?: string;
          };
          const cloudDecoders = sanitizeDecoderIds(existingData.completedDecoders);
          const mergedSet = new Set([...cloudDecoders, ...localDecoders]);
          const merged = [...mergedSet].slice(0, 20);
          const decodersChanged =
            merged.length !== cloudDecoders.length ||
            merged.some((id, i) => id !== cloudDecoders[i]);
          const infoChanged =
            (safeDisplayName !== undefined &&
              safeDisplayName !== existingData.displayName) ||
            (safeEmail !== undefined && safeEmail !== existingData.email);

          if (decodersChanged || infoChanged) {
            const updatePayload: Record<string, unknown> = {
              completedDecoders: merged,
              updatedAt: serverTimestamp(),
            };
            if (safeDisplayName !== undefined) {
              updatePayload.displayName = safeDisplayName;
            }
            if (safeEmail !== undefined) {
              updatePayload.email = safeEmail;
            }
            try {
              await updateDoc(profileRef, updatePayload);
            } catch (updateErr) {
              handleFirestoreError(updateErr, OperationType.UPDATE, profilePath);
            }
          }
        }

        if (isCancelled) return;
        setIsProfileReady(true);

        unsubscribeSnapshot = onSnapshot(
          profileRef,
          (docSnap) => {
            if (docSnap.exists()) {
              const data = docSnap.data() as { completedDecoders?: unknown };
              setCompletedDecoders(sanitizeDecoderIds(data.completedDecoders));
            }
          },
          (snapErr) => {
            try {
              handleFirestoreError(snapErr, OperationType.GET, profilePath);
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
      } catch (err) {
        if (!isCancelled) {
          try {
            if (err instanceof Error && err.message.startsWith('{')) {
              throw err;
            }
            handleFirestoreError(err, OperationType.GET, profilePath);
          } catch (formattedErr) {
            setFatalError(
              formattedErr instanceof Error
                ? formattedErr
                : new Error(String(formattedErr))
            );
          }
        }
      }
    };

    void initAndSubscribeProfile();

    return () => {
      isCancelled = true;
      if (unsubscribeSnapshot) unsubscribeSnapshot();
    };
  }, [isAuthReady, user]);

  const toggleDecoderCompleted = useCallback(
    (cardId: string) => {
      if (!VALID_DECODER_IDS.has(cardId)) return;

      setCompletedDecoders((prev) => {
        const next = prev.includes(cardId)
          ? prev.filter((id) => id !== cardId)
          : [...prev, cardId].slice(0, 20);

        if (user && isProfileReady) {
          const profilePath = `users/${user.uid}`;
          const profileRef = doc(db, 'users', user.uid);
          void updateDoc(profileRef, {
            completedDecoders: next,
            updatedAt: serverTimestamp(),
          }).catch((err) => {
            try {
              handleFirestoreError(err, OperationType.UPDATE, profilePath);
            } catch (formattedErr) {
              setFatalError(
                formattedErr instanceof Error
                  ? formattedErr
                  : new Error(String(formattedErr))
              );
            }
          });
        }
        return next;
      });
    },
    [user, isProfileReady]
  );

  if (fatalError) {
    throw fatalError;
  }

  const signInWithGoogle = useCallback(async () => {
    if (isSigningIn) return;
    setAuthError(null);
    setIsSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setAuthError(null);
      } else if (code === 'auth/popup-blocked') {
        setAuthError(
          'Your browser blocked the sign-in window. Please allow pop-ups for this site and try again.'
        );
      } else if (
        code === 'auth/missing-initial-state' ||
        code === 'auth/web-storage-unsupported' ||
        code === 'auth/operation-not-supported-in-this-environment' ||
        code === 'auth/internal-error'
      ) {
        setAuthError(
          isEmbeddedFrame
            ? 'Google Sign-In cannot read browser session storage inside an embedded preview. Please open this app in a full browser tab and try again.'
            : 'Your browser blocked temporary sign-in storage. Please exit Private/Incognito mode, allow cookies for sign-in, and try again.'
        );
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          'This website address is not authorized for sign-in yet. Please use the main app link or add this domain in Firebase Console.'
        );
      } else if (code === 'auth/network-request-failed') {
        setAuthError('Unable to sign in while offline. Please check your connection.');
      } else {
        setAuthError('Unable to sign in right now. Please try again.');
      }
    } finally {
      setIsSigningIn(false);
    }
  }, [isSigningIn, isEmbeddedFrame]);

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    try {
      await signOut(auth);
    } catch {
      setAuthError('Unable to sign out right now. Please try again.');
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthReady,
        isProfileReady,
        isSigningIn,
        isEmbeddedFrame,
        authError,
        clearAuthError: () => setAuthError(null),
        signInWithGoogle,
        signOutUser,
        completedDecoders,
        toggleDecoderCompleted,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
