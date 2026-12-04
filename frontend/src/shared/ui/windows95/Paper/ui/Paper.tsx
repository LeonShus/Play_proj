import { forwardRef } from "react";
import type { HTMLAttributes } from "react";

import { StyledPaper } from "./styled";
import type { StyledPaperProps } from "./styled";

export type PaperProps = HTMLAttributes<HTMLDivElement> & StyledPaperProps;

export const Paper = forwardRef<HTMLDivElement, PaperProps>(function Paper(
  { variant = "raised", ...props },
  ref,
) {
  return <StyledPaper {...props} ref={ref} variant={variant} />;
});
