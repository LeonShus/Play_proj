import { forwardRef } from "react";
import type { HTMLAttributes } from "react";

import { StyledPaper } from "./styled";
import type { StyledPaperProps } from "./styled";

export type PaperProps = Omit<HTMLAttributes<HTMLDivElement>, "style"> & StyledPaperProps;

export const Paper = forwardRef<HTMLDivElement, PaperProps>(function Paper(
  { padding = "md", variant = "raised", ...props },
  ref,
) {
  return <StyledPaper {...props} padding={padding} ref={ref} variant={variant} />;
});
