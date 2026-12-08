import { forwardRef } from "react";
import type { ButtonHTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from "react";

import { getPanelId, getTabId, useTabsContext } from "./context";
import { StyledTabsTab } from "./styled";

export type TabsTabProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "style" | "type" | "value"
> & {
  children?: ReactNode;
  value: string;
};

export const TabsTab = forwardRef<HTMLButtonElement, TabsTabProps>(function TabsTab(
  { children, disabled = false, onClick, onKeyDown, value, ...props },
  ref,
) {
  const { baseId, onChange, orientation, value: activeValue } = useTabsContext();
  const active = activeValue === value;
  const tabId = getTabId(baseId, value);
  const panelId = getPanelId(baseId, value);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (!event.defaultPrevented && !disabled) {
      onChange(value);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || disabled) {
      return;
    }

    const isPreviousKey =
      orientation === "horizontal" ? event.key === "ArrowLeft" : event.key === "ArrowUp";
    const isNextKey =
      orientation === "horizontal" ? event.key === "ArrowRight" : event.key === "ArrowDown";

    if (!isPreviousKey && !isNextKey && event.key !== "Home" && event.key !== "End") {
      return;
    }

    event.preventDefault();
    const tabButtons = Array.from(
      event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]') ?? [],
    ).filter((tabButton) => !tabButton.disabled);
    const currentIndex = tabButtons.indexOf(event.currentTarget);

    if (currentIndex < 0 || tabButtons.length === 0) {
      return;
    }

    const nextIndex =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? tabButtons.length - 1
          : (currentIndex + (isNextKey ? 1 : -1) + tabButtons.length) % tabButtons.length;
    const nextTab = tabButtons[nextIndex];

    nextTab?.focus();
    nextTab?.click();
  };

  return (
    <StyledTabsTab
      {...props}
      aria-controls={panelId}
      aria-selected={active}
      data-state={active ? "active" : "inactive"}
      disabled={disabled}
      id={tabId}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      ref={ref}
      role="tab"
      tabIndex={active ? 0 : -1}
      type="button"
      active={active}
    >
      {children}
    </StyledTabsTab>
  );
});
