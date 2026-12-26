import { useEffect, useSyncExternalStore } from 'react';

export type ToastTone = 'success' | 'info' | 'error';

export type Toast = {
  id: number;
  message: string;
  tone: ToastTone;
};

let current: Toast | null = null;
let queue: Toast[] = [];
let sequence = 0;
let timer: number | undefined;
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) listener();
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Non-reactive snapshot of the current toast, used by toast bridges. */
export function getToast(): Toast | null {
  return current;
}

function showNext(): void {
  current = queue.shift() ?? null;
  if (timer !== undefined) window.clearTimeout(timer);
  if (current) {
    timer = window.setTimeout(() => {
      current = null;
      emit();
      showNext();
    }, 3200);
  }
  emit();
}

export function dismissToast(): void {
  current = null;
  if (timer !== undefined) window.clearTimeout(timer);
  timer = undefined;
  showNext();
}

export function showToast(message: string, tone: ToastTone = 'success'): void {
  sequence += 1;
  const next = { id: sequence, message, tone };
  if (!current) {
    queue.push(next);
    showNext();
    return;
  }
  if (current.message === message || queue.some((item) => item.message === message)) return;
  queue.push(next);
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
