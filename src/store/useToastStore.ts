import { create } from "zustand";

export type ToastType =
  | "success"
  | "error"
  | "warning"
  | "info";

interface Toast {
  message: string;
  type: ToastType;
}

interface ToastState {
  toast: Toast | null;
  showToast: (
    message: string,
    type?: ToastType,
  ) => void;
  hideToast: () => void;
}

export const useToastStore = create<ToastState>(
  (set) => ({
    toast: null,

    showToast: (
      message,
      type = "info",
    ) => {
      set({
        toast: {
          message,
          type,
        },
      });
    },

    hideToast: () => {
      set({
        toast: null,
      });
    },
  }),
);