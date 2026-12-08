import { forwardRef, useCallback, useId, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";

import { TabsContext } from "./context";
import type { TabsOrientation } from "./context";
import { StyledTabs } from "./styled";

export type TabsProps = Omit<HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "style"> & {
  children?: ReactNode;
  defaultValue?: string;
  onChange?: (value: string) => void;
  orientation?: TabsOrientation;
  value?: string;
};

export const TabsRoot = forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  { children, defaultValue, id, onChange, orientation = "horizontal", value, ...props },
  ref,
) {
  const generatedId = useId();
  const baseId = id ?? `windows95-tabs-${generatedId}`;
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const activeValue = value ?? uncontrolledValue;
  const handleChange = useCallback(
    (nextValue: string) => {
      if (value === undefined) {
        setUncontrolledValue(nextValue);
      }
      onChange?.(nextValue);
    },
    [onChange, value],
  );

  return (
    <TabsContext.Provider
      value={{ baseId, onChange: handleChange, orientation, value: activeValue }}
    >
      <StyledTabs {...props} id={baseId} orientation={orientation} ref={ref}>
        {children}
      </StyledTabs>
    </TabsContext.Provider>
  );
});
