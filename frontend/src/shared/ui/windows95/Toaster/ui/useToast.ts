import { useContext } from "react";

import { ToastContext } from "./context";

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within Toaster");
  }

  return context;
}
