import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import type { ToastMessage } from '../types';

interface ToastContainerProps {
  toasts: ToastMessage[];
  dismissLabel: string;
  onDismiss: (id: string) => void;
}

export function ToastContainer({
  toasts,
  dismissLabel,
  onDismiss,
}: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed bottom-5 right-5 z-50 flex w-[calc(100%-2.5rem)] max-w-sm flex-col gap-2.5"
    >
      {toasts.map((toast) => {
        const isError = toast.type === 'error';
        const isInfo = toast.type === 'info';
        const Icon = isError ? AlertCircle : isInfo ? Info : CheckCircle2;

        return (
          <div
            key={toast.id}
            role="status"
            className={`animate-toast-in pointer-events-auto flex items-start gap-2.5 rounded-lg border px-4 py-3 text-sm shadow-md ${
              isError
                ? 'border-[#FECACA] bg-[#FEF2F2] text-[#991B1B] dark:border-[#7F1D1D] dark:bg-[#2A1719] dark:text-[#FECACA]'
                : isInfo
                ? 'border-[#D4D9E2] bg-white text-[#14181F] dark:border-[#343B47] dark:bg-[#1C2026] dark:text-[#F1F3F6]'
                : 'border-[#BBF7D0] bg-white text-[#14181F] dark:border-[#1E462D] dark:bg-[#1C2026] dark:text-[#F1F3F6]'
            }`}
          >
            <Icon
              className={`mt-0.5 h-4 w-4 shrink-0 ${
                isError
                  ? 'text-red-600 dark:text-red-400'
                  : isInfo
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-emerald-600 dark:text-emerald-400'
              }`}
              aria-hidden="true"
            />
            <p className="flex-1 leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label={dismissLabel}
              className="rounded-md p-0.5 text-slate-400 transition-colors hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
