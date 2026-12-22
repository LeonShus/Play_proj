import { createContext } from "react";

import { windows95Theme } from "@/shared/ui/windows95";

export type LayoutContextValue = {
  theme: typeof windows95Theme;
};

export const layoutContextValue: LayoutContextValue = {
  theme: windows95Theme,
};

export const LayoutContext = createContext<LayoutContextValue | undefined>(undefined);
