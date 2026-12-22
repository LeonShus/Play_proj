import styled from "@emotion/styled";

import { windows95Theme } from "../../theme";

export type StyledInputProps = {
  invalid?: boolean;
  width?: "auto" | "sm" | "md" | "lg" | "full";
};

export const StyledInput = styled("input", {
  shouldForwardProp: (prop) => prop !== "invalid" && prop !== "width",
})<StyledInputProps>(({ invalid, width = "full" }) => ({
  display: "block",
  boxSizing: "border-box",
  width: width === "auto" ? "auto" : "100%",
  maxWidth:
    width === "auto" || width === "full" ? "none" : windows95Theme.metrics.inputWidth[width],
  minWidth: 0,
  height: windows95Theme.metrics.inputHeight,
  padding: `0 ${windows95Theme.metrics.inputPaddingInline}`,
  border: `${windows95Theme.metrics.inputBorderWidth} solid ${windows95Theme.colors.darkShadow}`,
  borderTopColor: windows95Theme.colors.darkShadow,
  borderRightColor: windows95Theme.colors.highlight,
  borderBottomColor: windows95Theme.colors.highlight,
  borderLeftColor: windows95Theme.colors.darkShadow,
  borderRadius: 0,
  background: windows95Theme.colors.window,
  boxShadow: invalid
    ? `inset 1px 1px 0 ${windows95Theme.colors.error}, inset -1px -1px 0 ${windows95Theme.colors.errorHighlight}`
    : `inset 1px 1px 0 ${windows95Theme.colors.shadow}, inset -1px -1px 0 ${windows95Theme.colors.light}`,
  color: windows95Theme.colors.windowText,
  fontFamily: windows95Theme.typography.fontFamily,
  fontSize: windows95Theme.typography.fontSize,
  lineHeight: windows95Theme.typography.lineHeight,
  outline: "none",
  transition: "none",

  "&:focus": {
    outline: `${windows95Theme.metrics.focusOutlineWidth} dotted ${invalid ? windows95Theme.colors.error : windows95Theme.colors.darkShadow}`,
    outlineOffset: windows95Theme.metrics.focusOutlineOffset.input,
  },
  "&[aria-invalid='true']": {
    boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.error}, inset -1px -1px 0 ${windows95Theme.colors.errorHighlight}`,
  },
  "&[aria-invalid='true']:focus": {
    outlineColor: windows95Theme.colors.error,
  },
  "&:disabled": {
    background: windows95Theme.colors.light,
    color: windows95Theme.colors.disabledText,
    textShadow: `1px 1px 0 ${windows95Theme.colors.highlight}`,
  },
  "&[readonly]": {
    background: windows95Theme.colors.buttonFace,
  },
  "&::placeholder": {
    color: windows95Theme.colors.shadow,
    opacity: 1,
  },
  [`@media ${windows95Theme.media.mobile}`]: {
    height: windows95Theme.metrics.mobile.inputHeight,
    paddingInline: windows95Theme.metrics.mobile.inputPaddingInline,
    fontSize: windows95Theme.typography.mobile.fontSize,
    lineHeight: windows95Theme.typography.mobile.lineHeight,
  },
}));
