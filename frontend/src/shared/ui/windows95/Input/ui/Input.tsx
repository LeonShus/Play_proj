import { forwardRef } from "react";
import type { InputHTMLAttributes } from "react";

import { StyledInput } from "./styled";
import type { StyledInputProps } from "./styled";

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "style"> & StyledInputProps;

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { "aria-invalid": ariaInvalid, invalid, width = "full", ...props },
  ref,
) {
  return (
    <StyledInput
      {...props}
      aria-invalid={ariaInvalid ?? invalid}
      invalid={invalid}
      ref={ref}
      width={width}
    />
  );
});
