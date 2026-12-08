import { forwardRef } from "react";
import type { HTMLAttributes } from "react";

import { useTabsContext } from "./context";
import { StyledTabsList } from "./styled";

export type TabsListProps = Omit<HTMLAttributes<HTMLDivElement>, "style">;

export const TabsList = forwardRef<HTMLDivElement, TabsListProps>(function TabsList(props, ref) {
  const { orientation } = useTabsContext();

  return (
    <StyledTabsList
      {...props}
      aria-orientation={orientation}
      orientation={orientation}
      ref={ref}
      role="tablist"
    />
  );
});
