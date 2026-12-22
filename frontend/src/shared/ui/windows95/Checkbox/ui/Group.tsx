import { useMemo, useState } from "react";

import { CheckboxGroupContext } from "./context";
import { StyledCheckboxGroup } from "./styled";
import type { CheckboxGroupContextValue, CheckboxGroupProps } from "./types";

export function CheckboxGroup({
  children,
  defaultValue,
  disabled,
  name,
  onChange,
  orientation = "horizontal",
  value,
  ...props
}: CheckboxGroupProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState<string[]>(() =>
    (defaultValue ?? []).map(String),
  );
  const selectedValues = value === undefined ? uncontrolledValue : value.map(String);
  const contextValue = useMemo<CheckboxGroupContextValue>(
    () => ({
      disabled,
      name,
      onChange: (nextValue, checked) => {
        const nextValues = checked
          ? selectedValues.includes(nextValue)
            ? selectedValues
            : [...selectedValues, nextValue]
          : selectedValues.filter((currentValue) => currentValue !== nextValue);

        if (value === undefined) {
          setUncontrolledValue(nextValues);
        }
        onChange?.(nextValues);
      },
      value: selectedValues,
    }),
    [disabled, name, onChange, selectedValues, value],
  );

  return (
    <CheckboxGroupContext.Provider value={contextValue}>
      <StyledCheckboxGroup
        {...props}
        aria-label={props["aria-label"]}
        orientation={orientation}
        role="group"
      >
        {children}
      </StyledCheckboxGroup>
    </CheckboxGroupContext.Provider>
  );
}
