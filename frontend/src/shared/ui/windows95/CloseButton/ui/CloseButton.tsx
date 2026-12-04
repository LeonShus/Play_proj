import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";

import { StyledCloseButton } from "./styled";

export type CloseButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "style">;

export const CloseButton = forwardRef<HTMLButtonElement, CloseButtonProps>(function CloseButton(
  { "aria-label": ariaLabel = "Close", disabled, type = "button", ...props },
  ref,
) {
  return (
    <StyledCloseButton
      {...props}
      aria-label={ariaLabel}
      disabled={disabled}
      ref={ref}
      type={type}
    />
  );
});
