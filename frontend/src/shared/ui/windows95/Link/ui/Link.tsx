import { forwardRef } from "react";
import type { MouseEvent } from "react";
import type { LinkProps as RouterLinkProps } from "react-router-dom";

import { StyledLink } from "./styled";
import type { StyledLinkProps } from "./styled";

export type LinkProps = Omit<RouterLinkProps, "children" | "style"> &
  StyledLinkProps & {
    children?: RouterLinkProps["children"];
  };

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { children, disabled = false, onClick, size = "default", underline = "always", ...props },
  ref,
) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (disabled) {
      event.preventDefault();
    }
  };

  return (
    <StyledLink
      {...props}
      aria-disabled={disabled || undefined}
      disabled={disabled}
      onClick={handleClick}
      ref={ref}
      size={size}
      tabIndex={disabled ? -1 : props.tabIndex}
      underline={underline}
    >
      {children}
    </StyledLink>
  );
});
