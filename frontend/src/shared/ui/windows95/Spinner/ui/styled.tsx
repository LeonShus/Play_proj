import styled from "@emotion/styled";

import { windows95Theme } from "../../theme";
import type { SpinnerSize } from "./Spinner";

export type StyledSpinnerProps = {
  labelPosition?: "inline" | "below";
};

export type StyledSpinnerTrackProps = {
  size?: SpinnerSize;
};

export type StyledSpinnerSegmentProps = {
  index?: number;
};

export const StyledSpinner = styled("div", {
  shouldForwardProp: (prop) => prop !== "labelPosition",
})<StyledSpinnerProps>(({ labelPosition = "inline" }) => ({
  display: "flex",
  maxWidth: "100%",
  alignItems: labelPosition === "below" ? "flex-start" : "center",
  gap: windows95Theme.metrics.stackGap.sm,
  flexDirection: labelPosition === "below" ? "column" : "row",
  color: windows95Theme.colors.windowText,
  fontFamily: windows95Theme.typography.fontFamily,
  fontSize: windows95Theme.typography.fontSize,
  lineHeight: windows95Theme.typography.lineHeight,

  [`@media ${windows95Theme.media.mobile}`]: {
    gap: windows95Theme.metrics.mobile.stackGap.sm,
    fontSize: windows95Theme.typography.mobile.fontSize,
    lineHeight: windows95Theme.typography.mobile.lineHeight,
  },
}));

export const StyledSpinnerTrack = styled("span", {
  shouldForwardProp: (prop) => prop !== "size",
})<StyledSpinnerTrackProps>(({ size = "md" }) => ({
  display: "flex",
  width: windows95Theme.metrics.spinnerTrackWidth[size],
  maxWidth: "100%",
  height: windows95Theme.metrics.spinnerTrackHeight[size],
  flex: "0 1 auto",
  gap: windows95Theme.metrics.spinnerSegmentGap,
  boxSizing: "border-box",
  padding: windows95Theme.metrics.spinnerPadding,
  border: `${windows95Theme.metrics.inputBorderWidth} solid ${windows95Theme.colors.darkShadow}`,
  borderTopColor: windows95Theme.colors.darkShadow,
  borderRightColor: windows95Theme.colors.highlight,
  borderBottomColor: windows95Theme.colors.highlight,
  borderLeftColor: windows95Theme.colors.darkShadow,
  background: windows95Theme.colors.buttonFace,
  boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.shadow}, inset -1px -1px 0 ${windows95Theme.colors.light}`,

  [`@media ${windows95Theme.media.mobile}`]: {
    width: windows95Theme.metrics.mobile.spinnerTrackWidth[size],
    height: windows95Theme.metrics.mobile.spinnerTrackHeight[size],
  },
}));

export const StyledSpinnerSegment = styled("span", {
  shouldForwardProp: (prop) => prop !== "index",
})<StyledSpinnerSegmentProps>(({ index = 0 }) => ({
  display: "block",
  minWidth: 0,
  flex: "1 1 0",
  background: windows95Theme.colors.shadow,
  animation: `windows95-spinner-segment ${windows95Theme.metrics.spinnerAnimationDuration} steps(1, end) infinite`,
  animationDelay: `${index * windows95Theme.metrics.spinnerAnimationDelay}s`,

  "@keyframes windows95-spinner-segment": {
    "0%, 100%": {
      background: windows95Theme.colors.shadow,
    },
    "35%": {
      background: windows95Theme.colors.titleBar,
    },
  },
  "@media (prefers-reduced-motion: reduce)": {
    animation: "none",
  },
}));

export const StyledSpinnerLabel = styled("span")({
  minWidth: 0,
  overflowWrap: "anywhere",
});
