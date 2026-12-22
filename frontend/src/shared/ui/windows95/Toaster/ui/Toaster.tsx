import { createPortal } from "react-dom";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";

import { Alert } from "../../Alert";
import { ToastContext } from "./context";
import { StyledToastItem, StyledToaster } from "./styled";
import type { ToastFactoryOptions, ToastOptions, ToasterProps } from "./types";

type ToastItem = Required<Pick<ToastOptions, "duration" | "variant" | "closeLabel">> &
  Pick<ToastOptions, "message" | "title"> & {
    id: string;
  };

const defaultToastDuration = 5000;
const defaultCloseLabel = "Закрыть уведомление";

function ToastItemView({ toast, onClose }: { toast: ToastItem; onClose: (id: string) => void }) {
  useEffect(() => {
    if (toast.duration <= 0) {
      return undefined;
    }

    const timer = window.setTimeout(() => onClose(toast.id), toast.duration);
    return () => window.clearTimeout(timer);
  }, [onClose, toast.duration, toast.id]);

  return (
    <StyledToastItem>
      <Alert
        closeLabel={toast.closeLabel}
        onClose={() => onClose(toast.id)}
        title={toast.title}
        variant={toast.variant}
      >
        {toast.message}
      </Alert>
    </StyledToastItem>
  );
}

export function Toaster({ children, position = "bottom-right" }: ToasterProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(0);

  const close = useCallback((id: string) => {
    setToasts((currentToasts) => currentToasts.filter((toast) => toast.id !== id));
  }, []);

  const show = useCallback((options: ToastOptions) => {
    const id = `windows95-toast-${nextId.current}`;
    nextId.current += 1;

    setToasts((currentToasts) => [
      ...currentToasts,
      {
        closeLabel: options.closeLabel ?? defaultCloseLabel,
        duration: options.duration ?? defaultToastDuration,
        id,
        message: options.message,
        title: options.title,
        variant: options.variant ?? "info",
      },
    ]);

    return id;
  }, []);

  const createVariantToast = useCallback(
    (variant: ToastItem["variant"], message: ReactNode, options?: ToastFactoryOptions) =>
      show({ ...options, message, variant }),
    [show],
  );
  const error = useCallback(
    (message: ReactNode, options?: ToastFactoryOptions) =>
      createVariantToast("error", message, options),
    [createVariantToast],
  );
  const info = useCallback(
    (message: ReactNode, options?: ToastFactoryOptions) =>
      createVariantToast("info", message, options),
    [createVariantToast],
  );
  const success = useCallback(
    (message: ReactNode, options?: ToastFactoryOptions) =>
      createVariantToast("success", message, options),
    [createVariantToast],
  );
  const warning = useCallback(
    (message: ReactNode, options?: ToastFactoryOptions) =>
      createVariantToast("warning", message, options),
    [createVariantToast],
  );

  const contextValue = useMemo(
    () => ({ close, error, info, show, success, warning }),
    [close, error, info, show, success, warning],
  );
  const toastLayer = (
    <StyledToaster aria-label="Уведомления" position={position}>
      {toasts.map((toast) => (
        <ToastItemView key={toast.id} onClose={close} toast={toast} />
      ))}
    </StyledToaster>
  );

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      {typeof document === "undefined" ? null : createPortal(toastLayer, document.body)}
    </ToastContext.Provider>
  );
}
