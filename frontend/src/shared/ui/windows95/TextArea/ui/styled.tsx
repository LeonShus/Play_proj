import styled from "@emotion/styled";

import { windows95Theme } from "../../theme";

export type StyledTextAreaProps = {
  height?: "sm" | "md" | "lg";
  invalid?: boolean;
  resize?: "none" | "vertical";
  width?: "auto" | "sm" | "md" | "lg" | "full";
};

export const StyledTextArea = styled("textarea", {
  shouldForwardProp: (prop) =>
    prop !== "height" && prop !== "invalid" && prop !== "resize" && prop !== "width",
})<StyledTextAreaProps>(({ height = "md", invalid, resize = "none", width = "full" }) => ({
  display: "block",
  width: windows95Theme.metrics.inputWidth[width],
  minWidth: 0,
  height: windows95Theme.metrics.textAreaHeight[height],
  padding: windows95Theme.metrics.textAreaPadding,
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
  resize,
  transition: "none",

  "&:focus": {
    outline: `1px dotted ${invalid ? windows95Theme.colors.error : windows95Theme.colors.darkShadow}`,
    outlineOffset: "-3px",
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
  "@media (forced-colors: active)": {
    forcedColorAdjust: "none",
  },
}));
