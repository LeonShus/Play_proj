import { forwardRef } from "react";
import { useContext } from "react";

import { RadioGroupContext } from "./context";
import { RadioGroup } from "./Group";
import { StyledRadioInput, StyledRadioLabel } from "./styled";
import type { RadioChangeEvent, RadioProps } from "./types";

export const Radio = Object.assign(
  forwardRef<HTMLInputElement, RadioProps>(function Radio(
    { checked, children, defaultChecked, disabled, onChange, value, ...props },
    ref,
  ) {
    const group = useContext(RadioGroupContext);
    const isChecked = group ? String(group.value) === String(value) : checked;
    const isDisabled = disabled || group?.disabled;

    const handleChange = (event: RadioChangeEvent) => {
      onChange?.(event);
      group?.onChange(event, value ?? event.target.value);
    };

    return (
      <StyledRadioLabel disabled={isDisabled}>
        <StyledRadioInput
          {...props}
          checked={group ? isChecked : checked}
          defaultChecked={group ? undefined : defaultChecked}
          disabled={isDisabled}
          name={group?.name}
          onChange={handleChange}
          ref={ref}
          type="radio"
          value={value}
        />
        {children}
      </StyledRadioLabel>
    );
  }),
  { Group: RadioGroup },
);
