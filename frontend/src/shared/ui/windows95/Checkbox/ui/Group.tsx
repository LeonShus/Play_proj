import { useMemo, useState } from "react";

import { CheckboxGroupContext } from "./context";
import { StyledCheckboxGroup } from "./styled";
import type { CheckboxGroupContextValue, CheckboxGroupProps, CheckboxValue } from "./types";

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
  const [uncontrolledValue, setUncontrolledValue] = useState<CheckboxValue[]>(defaultValue ?? []);
  const selectedValues = value ?? uncontrolledValue;
  const contextValue = useMemo<CheckboxGroupContextValue>(
    () => ({
      disabled,
      name,
      onChange: (nextValue, checked) => {
        const nextValues = checked
          ? selectedValues.some((currentValue) => String(currentValue) === String(nextValue))
            ? selectedValues
            : [...selectedValues, nextValue]
          : selectedValues.filter((currentValue) => String(currentValue) !== String(nextValue));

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
      <StyledCheckboxGroup {...props} aria-label={props["aria-label"]} orientation={orientation}>
        {children}
      </StyledCheckboxGroup>
    </CheckboxGroupContext.Provider>
  );
}
