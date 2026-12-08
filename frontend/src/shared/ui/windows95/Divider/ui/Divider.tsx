import { forwardRef } from "react";
import type { HTMLAttributes } from "react";

import { StyledDivider } from "./styled";
import type { StyledDividerProps } from "./styled";

export type DividerProps = Omit<HTMLAttributes<HTMLDivElement>, "children" | "style"> &
  StyledDividerProps;

export const Divider = forwardRef<HTMLDivElement, DividerProps>(function Divider(
  { orientation = "horizontal", size = "thin", spacing = "md", variant = "sunken", ...props },
  ref,
) {
  return (
    <StyledDivider
      {...props}
      aria-orientation={orientation}
      orientation={orientation}
      ref={ref}
      role="separator"
      size={size}
      spacing={spacing}
      variant={variant}
    />
  );
});
