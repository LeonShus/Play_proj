import { forwardRef } from "react";
import type { TextareaHTMLAttributes } from "react";

import { StyledTextArea } from "./styled";
import type { StyledTextAreaProps } from "./styled";

export type TextAreaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "style"> &
  StyledTextAreaProps;

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  {
    "aria-invalid": ariaInvalid,
    height = "md",
    invalid,
    resize = "none",
    width = "full",
    ...props
  },
  ref,
) {
  return (
    <StyledTextArea
      {...props}
      aria-invalid={ariaInvalid ?? invalid}
      height={height}
      invalid={invalid}
      ref={ref}
      resize={resize}
      width={width}
    />
  );
});
