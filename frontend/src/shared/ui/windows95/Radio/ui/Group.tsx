import { useMemo, useState } from "react";

import { RadioGroupContext } from "./context";
import { StyledRadioGroup } from "./styled";
import type { RadioGroupContextValue, RadioGroupProps, RadioValue } from "./types";

export function RadioGroup({
  children,
  defaultValue,
  disabled,
  name,
  onChange,
  orientation = "horizontal",
  value,
  ...props
}: RadioGroupProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState<RadioValue | undefined>(defaultValue);
  const selectedValue = value ?? uncontrolledValue;
  const contextValue = useMemo<RadioGroupContextValue>(
    () => ({
      disabled,
      name,
      onChange: (event, nextValue) => {
        if (value === undefined) {
          setUncontrolledValue(nextValue);
        }
        onChange?.(event);
      },
      value: selectedValue,
    }),
    [disabled, name, onChange, selectedValue, value],
  );

  return (
    <RadioGroupContext.Provider value={contextValue}>
      <StyledRadioGroup {...props} aria-label={props["aria-label"]} orientation={orientation}>
        {children}
      </StyledRadioGroup>
    </RadioGroupContext.Provider>
  );
}
