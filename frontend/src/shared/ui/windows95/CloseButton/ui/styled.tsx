import styled from "@emotion/styled";

import { windows95Theme } from "../../theme";

export const StyledCloseButton = styled("button")({
  position: "relative",
  display: "inline-flex",
  width: windows95Theme.metrics.closeButtonSize,
  height: windows95Theme.metrics.closeButtonSize,
  alignItems: "center",
  justifyContent: "center",
  flex: "0 0 auto",
  padding: 0,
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
  fontSize: windows95Theme.metrics.closeButtonGlyphSize,
  fontWeight: "bold",
  lineHeight: 1,
  outline: "none",
  textAlign: "center",
  userSelect: "none",
  transition: "none",

  "&::after": {
    content: '"×"',
    display: "block",
    transform: "translateY(-1px)",
  },
  "&:focus-visible": {
    outline: `${windows95Theme.metrics.focusOutlineWidth} dotted ${windows95Theme.colors.darkShadow}`,
    outlineOffset: `-${windows95Theme.metrics.focusInset}`,
  },
  "&:active:not(:disabled)": {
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
    width: windows95Theme.metrics.mobile.closeButtonSize,
    height: windows95Theme.metrics.mobile.closeButtonSize,
    fontSize: windows95Theme.metrics.mobile.closeButtonGlyphSize,
  },
});
