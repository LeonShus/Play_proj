import { forwardRef, useContext } from "react";

import { CheckboxGroupContext } from "./context";
import { CheckboxGroup } from "./Group";
import { StyledCheckboxInput, StyledCheckboxLabel } from "./styled";
import type { CheckboxChangeEvent, CheckboxProps } from "./types";

export const Checkbox = Object.assign(
  forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
    { checked, children, defaultChecked, disabled, onChange, value, ...props },
    ref,
  ) {
    const group = useContext(CheckboxGroupContext);
    const normalizedValue = value === undefined ? undefined : String(value);
    const isChecked = group
      ? normalizedValue !== undefined && group.value.includes(normalizedValue)
      : checked;
    const isDisabled = disabled || group?.disabled;

    const handleChange = (event: CheckboxChangeEvent) => {
      onChange?.(event);
      if (group && normalizedValue !== undefined) {
        group.onChange(normalizedValue, event.target.checked);
      }
    };

    return (
      <StyledCheckboxLabel disabled={isDisabled}>
        <StyledCheckboxInput
          {...props}
          checked={group ? isChecked : checked}
          defaultChecked={group ? undefined : defaultChecked}
          disabled={isDisabled}
          name={group?.name}
          onChange={handleChange}
          ref={ref}
          type="checkbox"
          value={normalizedValue}
        />
        {children}
      </StyledCheckboxLabel>
    );
  }),
  { Group: CheckboxGroup },
);
