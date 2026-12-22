import type { ReactNode } from "react";

import type { AlertVariant } from "../../Alert";

export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export type ToastOptions = {
  closeLabel?: string;
  duration?: number;
  message: ReactNode;
  title?: ReactNode;
  variant?: AlertVariant;
};

export type ToasterProps = {
  children?: ReactNode;
  position?: ToastPosition;
};

export type ToastFactoryOptions = Omit<ToastOptions, "message" | "variant">;
