import { useEffect, useSyncExternalStore } from 'react';

export type ToastTone = 'success' | 'info' | 'error';

export type Toast = {
  id: number;
  message: string;
  tone: ToastTone;
};

let current: Toast | null = null;
let sequence = 0;
let timer: number | undefined;
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function dismissToast(): void {
  current = null;
  if (timer !== undefined) window.clearTimeout(timer);
  emit();
}

export function showToast(message: string, tone: ToastTone = 'success'): void {
  sequence += 1;
  current = { id: sequence, message, tone };
  if (timer !== undefined) window.clearTimeout(timer);
  timer = window.setTimeout(() => dismissToast(), 3200);
  emit();
}

/** Renders the current toast inside the app shell. */
export function ToastHost() {
  const toast = useSyncExternalStore(subscribe, () => current, () => current);

  useEffect(() => () => dismissToast(), []);

  if (!toast) return null;

  return (
    <div className={`tw-toast tw-toast--${toast.tone}`} role="status" aria-live="polite">
      <span className="tw-toast__dot" aria-hidden="true" />
      <span>{toast.message}</span>
      <button type="button" className="tw-toast__close" onClick={dismissToast} aria-label="Dismiss notification">
        &times;
      </button>
    </div>
  );
}
