import { useCallback, useEffect, useRef, useState } from 'react';
import { useRegisterSW } from './registerSW';
import { hasUnsavedText, isProtectedWorkflowRoute, shouldAutoApply } from './updatePolicy';

/** A silent refresh still reads as "on resume" for this long after one. */
const RESUME_GRACE_MS = 60_000;
/** Backstop for sessions that stay in the foreground for hours. */
const UPDATE_CHECK_INTERVAL_MS = 60 * 60 * 1000;

export interface AppUpdate {
  /** A new version is waiting and the user has to decide. */
  showPrompt: boolean;
  applyUpdate: () => void;
  dismiss: () => void;
}

/**
 * Detects a waiting service worker and decides whether to apply it silently or
 * ask. See `updatePolicy.ts` for the rule and design.md §3.6 for why.
 */
export function useAppUpdate(): AppUpdate {
  const registrationRef = useRef<ServiceWorkerRegistration | undefined>(undefined);
  const lastResumeAtRef = useRef(0);
  const actedRef = useRef(false);
  const [dismissed, setDismissed] = useState(false);
  // `updateServiceWorker` reloads, but only once the new worker has activated.
  // Without this the card would flash for that window before the page went.
  const [autoApplying, setAutoApplying] = useState(false);

  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_swScriptUrl, registration) {
      registrationRef.current = registration;
    },
  });

  useEffect(() => {
    const check = () => void registrationRef.current?.update();

    // An installed iOS PWA resumes from the app switcher instead of reloading,
    // so this is the only dependable cue to go looking for a new worker.
    const onVisibility = () => {
      if (document.visibilityState !== 'visible') return;
      lastResumeAtRef.current = Date.now();
      setDismissed(false); // a fresh resume re-offers an update they waved off
      check();
    };

    document.addEventListener('visibilitychange', onVisibility);
    const timer = window.setInterval(check, UPDATE_CHECK_INTERVAL_MS);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.clearInterval(timer);
    };
  }, []);

  // Decide exactly once per detected update — `updateServiceWorker` is not a
  // stable reference, so without the guard this effect could re-fire.
  useEffect(() => {
    if (!needRefresh || actedRef.current) return;
    actedRef.current = true;

    const auto = shouldAutoApply({
      resumedFromBackground: Date.now() - lastResumeAtRef.current < RESUME_GRACE_MS,
      isProtectedWorkflow: isProtectedWorkflowRoute(window.location.pathname),
      hasUnsavedText: hasUnsavedText(),
    });

    if (auto) {
      setAutoApplying(true);
      void updateServiceWorker();
    }
  }, [needRefresh, updateServiceWorker]);

  const applyUpdate = useCallback(() => void updateServiceWorker(), [updateServiceWorker]);
  const dismiss = useCallback(() => setDismissed(true), []);

  return { showPrompt: needRefresh && !dismissed && !autoApplying, applyUpdate, dismiss };
}
