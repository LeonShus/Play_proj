import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";

import { StyledButton } from "./styled";
import type { StyledButtonProps } from "./styled";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & StyledButtonProps;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    children,
    className,
    disabled,
    pressed,
    size = "default",
    style,
    type = "button",
    ...buttonProps
  },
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
      style={style}
      type={type}
    >
      {children}
    </StyledButton>
  );
});
