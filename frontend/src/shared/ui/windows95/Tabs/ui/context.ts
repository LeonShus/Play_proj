import { createContext, useContext } from "react";

export type TabsOrientation = "horizontal" | "vertical";

export type TabsContextValue = {
  baseId: string;
  onChange: (value: string) => void;
  orientation: TabsOrientation;
  value?: string;
};

export const TabsContext = createContext<TabsContextValue | undefined>(undefined);

export function useTabsContext() {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error("Tabs subcomponents must be used inside Tabs");
  }

  return context;
}

export function getTabId(baseId: string, value: string) {
  return `${baseId}-tab-${encodeURIComponent(value)}`;
}

export function getPanelId(baseId: string, value: string) {
  return `${baseId}-panel-${encodeURIComponent(value)}`;
}
