import { forwardRef } from "react";
import type { HTMLAttributes } from "react";

import { StyledStack } from "./styled";
import type { StyledStackProps } from "./styled";

export type StackProps = Omit<HTMLAttributes<HTMLDivElement>, "style"> & StyledStackProps;

export const Stack = forwardRef<HTMLDivElement, StackProps>(function Stack(
  {
    align = "stretch",
    direction = "column",
    gap = "md",
    justify = "start",
    mobileDirection,
    wrap = false,
    ...props
  },
  ref,
) {
  return (
    <StyledStack
      {...props}
      align={align}
      direction={direction}
      gap={gap}
      justify={justify}
      mobileDirection={mobileDirection}
      ref={ref}
      wrap={wrap}
    />
  );
});
