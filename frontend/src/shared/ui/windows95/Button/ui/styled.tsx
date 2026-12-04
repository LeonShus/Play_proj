import styled from "@emotion/styled";

import { windows95Theme } from "../../theme";

export type StyledButtonProps = {
  pressed?: boolean;
  size?: "default" | "compact";
};

export const StyledButton = styled("button", {
  shouldForwardProp: (prop) => prop !== "pressed" && prop !== "size",
})<StyledButtonProps>(({ size }) => ({
  position: "relative",
  display: "inline-flex",
  minWidth: windows95Theme.metrics.buttonMinWidth,
  height: windows95Theme.metrics.buttonHeight,
  alignItems: "center",
  justifyContent: "center",
  padding: `0 ${windows95Theme.metrics.buttonPaddingInline}`,
  border: `${windows95Theme.metrics.buttonBorderWidth} solid ${windows95Theme.colors.darkShadow}`,
  borderTopColor: windows95Theme.colors.highlight,
  borderRightColor: windows95Theme.colors.darkShadow,
  borderBottomColor: windows95Theme.colors.darkShadow,
  borderLeftColor: windows95Theme.colors.highlight,
  borderRadius: 0,
  background: windows95Theme.colors.buttonFace,
  boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.light}, inset -1px -1px 0 ${windows95Theme.colors.shadow}`,
  color: windows95Theme.colors.buttonText,
  cursor: "default",
  fontFamily: windows95Theme.typography.fontFamily,
  fontSize: windows95Theme.typography.fontSize,
  lineHeight: windows95Theme.typography.lineHeight,
  textAlign: "center",
  userSelect: "none",
  transition: "none",

  ...(size === "compact"
    ? {
        minWidth: windows95Theme.metrics.buttonCompactMinWidth,
        height: windows95Theme.metrics.buttonCompactHeight,
        paddingInline: windows95Theme.metrics.buttonCompactPaddingInline,
      }
    : {}),

  "&:hover:not(:disabled)": {
    background: windows95Theme.colors.buttonFace,
  },
  "&:focus-visible": {
    outline: `1px dotted ${windows95Theme.colors.darkShadow}`,
    outlineOffset: `-${windows95Theme.metrics.focusInset}`,
  },
  "&:active:not(:disabled), &[data-state='pressed']": {
    borderTopColor: windows95Theme.colors.darkShadow,
    borderRightColor: windows95Theme.colors.highlight,
    borderBottomColor: windows95Theme.colors.highlight,
    borderLeftColor: windows95Theme.colors.darkShadow,
    boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.shadow}, inset -1px -1px 0 ${windows95Theme.colors.light}`,
    transform: "translate(1px, 1px)",
  },
  "&:disabled": {
    color: windows95Theme.colors.disabledText,
    cursor: "default",
    textShadow: `1px 1px 0 ${windows95Theme.colors.highlight}`,
  },
  [`@media ${windows95Theme.media.mobile}`]: {
    height:
      size === "compact"
        ? windows95Theme.metrics.mobile.buttonCompactHeight
        : windows95Theme.metrics.mobile.buttonHeight,
    minWidth:
      size === "compact"
        ? windows95Theme.metrics.mobile.buttonCompactMinWidth
        : windows95Theme.metrics.mobile.buttonMinWidth,
    paddingInline:
      size === "compact"
        ? windows95Theme.metrics.mobile.buttonCompactPaddingInline
        : windows95Theme.metrics.mobile.buttonPaddingInline,
    fontSize: windows95Theme.typography.mobile.fontSize,
    lineHeight: windows95Theme.typography.mobile.lineHeight,
  },
  "@media (forced-colors: active)": {
    forcedColorAdjust: "none",
  },
}));
