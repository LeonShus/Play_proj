import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";

import { getPanelId, getTabId, useTabsContext } from "./context";
import { StyledTabsPanel } from "./styled";

export type TabsPanelProps = Omit<HTMLAttributes<HTMLDivElement>, "style"> & {
  children?: ReactNode;
  value: string;
};

export const TabsPanel = forwardRef<HTMLDivElement, TabsPanelProps>(function TabsPanel(
  { children, value, ...props },
  ref,
) {
  const { baseId, value: activeValue } = useTabsContext();
  const active = activeValue === value;

  return (
    <StyledTabsPanel
      {...props}
      aria-labelledby={getTabId(baseId, value)}
      hidden={!active}
      id={getPanelId(baseId, value)}
      ref={ref}
      role="tabpanel"
      tabIndex={0}
    >
      {children}
    </StyledTabsPanel>
  );
});
