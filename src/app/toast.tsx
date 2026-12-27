import { useEffect, useSyncExternalStore } from 'react';
import { CircleAlert, CircleCheck, Info, X } from 'lucide-react';
import { Alert, AlertDescription, AlertAction } from '../components/ui/alert';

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

/** Renders the current toast inside the app shell using the shadcn Alert pattern. */
export function ToastHost() {
  const toast = useSyncExternalStore(subscribe, () => current, () => current);

  useEffect(() => () => dismissToast(), []);

  if (!toast) return null;

  const destructive = toast.tone === 'error';
  const Icon = destructive ? CircleAlert : toast.tone === 'info' ? Info : CircleCheck;

  return (
    <div className={`tw-toast tw-toast--${toast.tone}`}>
      <Alert
        variant={destructive ? 'destructive' : 'default'}
        role="status"
        aria-live="polite"
        className="tw-toast__alert"
      >
        <Icon className="size-4" aria-hidden="true" />
        <AlertDescription className="text-sm font-medium text-foreground">
          {toast.message}
        </AlertDescription>
        <AlertAction>
          <button
            type="button"
            className="tw-toast__close"
            onClick={dismissToast}
            aria-label="Dismiss notification"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </AlertAction>
      </Alert>
    </div>
  );
}
