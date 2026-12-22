import { createContext } from "react";
import type { ReactNode } from "react";

import type { ToastFactoryOptions, ToastOptions } from "./types";

export type ToastContextValue = {
  close: (id: string) => void;
  error: (message: ReactNode, options?: ToastFactoryOptions) => string;
  info: (message: ReactNode, options?: ToastFactoryOptions) => string;
  show: (options: ToastOptions) => string;
  success: (message: ReactNode, options?: ToastFactoryOptions) => string;
  warning: (message: ReactNode, options?: ToastFactoryOptions) => string;
};

export const ToastContext = createContext<ToastContextValue | undefined>(undefined);
