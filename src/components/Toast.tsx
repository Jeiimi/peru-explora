import { useEffect } from "react";
import { useToastStore } from "../store/useToastStore";
import type { ToastType } from "../store/useToastStore";

function getToastIcon(type: ToastType) {
  if (type === "success") {
    return "✅";
  }

  if (type === "error") {
    return "❌";
  }

  if (type === "warning") {
    return "⚠️";
  }

  return "ℹ️";
}

export default function Toast() {
  const toast = useToastStore(
    (state) => state.toast,
  );

  const hideToast = useToastStore(
    (state) => state.hideToast,
  );

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timer = window.setTimeout(() => {
      hideToast();
    }, 3000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [toast, hideToast]);

  if (!toast) {
    return null;
  }

  return (
    <div
      className={`toast toast--${toast.type}`}
      role="status"
      aria-live="polite"
    >
      <span className="toast__icon">
        {getToastIcon(toast.type)}
      </span>

      <p className="toast__message">
        {toast.message}
      </p>

      <button
        className="toast__close"
        type="button"
        onClick={hideToast}
        aria-label="Cerrar notificación"
      >
        ✕
      </button>
    </div>
  );
}