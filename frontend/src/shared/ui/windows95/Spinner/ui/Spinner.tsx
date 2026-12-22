import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";

import {
  StyledSpinner,
  StyledSpinnerLabel,
  StyledSpinnerSegment,
  StyledSpinnerTrack,
} from "./styled";

export type SpinnerSize = "sm" | "md" | "lg";

export type SpinnerProps = Omit<HTMLAttributes<HTMLDivElement>, "children" | "style"> & {
  label?: ReactNode;
  labelPosition?: "inline" | "below";
  size?: SpinnerSize;
};

const segmentIndexes = Array.from({ length: 8 }, (_, index) => index);

export const Spinner = forwardRef<HTMLDivElement, SpinnerProps>(function Spinner(
  { "aria-label": ariaLabel, label, labelPosition = "inline", size = "md", ...props },
  ref,
) {
  const hasLabel = label !== undefined && label !== null && label !== false && label !== "";

  return (
    <StyledSpinner
      {...props}
      aria-busy="true"
      aria-label={ariaLabel ?? (hasLabel ? undefined : "Loading")}
      labelPosition={labelPosition}
      ref={ref}
      role="status"
    >
      <StyledSpinnerTrack aria-hidden="true" size={size}>
        {segmentIndexes.map((index) => (
          <StyledSpinnerSegment index={index} key={index} />
        ))}
      </StyledSpinnerTrack>
      {hasLabel ? <StyledSpinnerLabel>{label}</StyledSpinnerLabel> : null}
    </StyledSpinner>
  );
});
