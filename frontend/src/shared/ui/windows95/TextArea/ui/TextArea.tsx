import { forwardRef } from "react";
import type { TextareaHTMLAttributes } from "react";

import { StyledTextArea } from "./styled";
import type { StyledTextAreaProps } from "./styled";

export type TextAreaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "style"> &
  StyledTextAreaProps;

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { "aria-invalid": ariaInvalid, invalid, resize = "none", rows = 3, width = "full", ...props },
  ref,
) {
  return (
    <StyledTextArea
      {...props}
      aria-invalid={ariaInvalid ?? invalid}
      invalid={invalid}
      ref={ref}
      resize={resize}
      rows={rows}
      width={width}
    />
  );
});
