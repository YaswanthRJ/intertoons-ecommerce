interface ToastItem {
  id: string;
  message: string;
}

interface CartToastViewportProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

function CartToastViewport({ toasts, onDismiss }: CartToastViewportProps) {
  if (!toasts.length) {
    return null;
  }

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex max-w-sm flex-col gap-2"
      aria-live="polite"
    >
      {toasts.slice(0, 3).map((toast) => (
        <div
          key={toast.id}
          className="rounded-xl border border-slate-200/70 bg-white/90 px-4 py-3 text-sm font-medium text-slate-700 shadow-lg shadow-slate-900/10 backdrop-blur"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="leading-5">{toast.message}</span>
            <button
              type="button"
              className="mt-0.5 text-slate-400 transition hover:text-slate-700"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CartToastViewport;
export type { ToastItem };
