import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";

import { StyledButton } from "./styled";
import type { StyledButtonProps } from "./styled";

export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style"> &
  StyledButtonProps;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { children, className, disabled, pressed, size = "default", type = "button", ...buttonProps },
  ref,
) {
  return (
    <StyledButton
      {...buttonProps}
      aria-pressed={pressed}
      className={className}
      data-state={disabled ? "disabled" : pressed ? "pressed" : "raised"}
      disabled={disabled}
      ref={ref}
      size={size}
      type={type}
    >
      {children}
    </StyledButton>
  );
});
