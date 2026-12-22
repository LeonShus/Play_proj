import styled from "@emotion/styled";

import { windows95Theme } from "../../theme";

export type StyledCheckboxGroupProps = {
  orientation?: "horizontal" | "vertical";
};

export type StyledCheckboxLabelProps = {
  disabled?: boolean;
};

export const StyledCheckboxGroup = styled("div", {
  shouldForwardProp: (prop) => prop !== "orientation",
})<StyledCheckboxGroupProps>(({ orientation = "horizontal" }) => ({
  display: "flex",
  flexDirection: orientation === "vertical" ? "column" : "row",
  flexWrap: orientation === "vertical" ? "nowrap" : "wrap",
  gap: windows95Theme.metrics.checkboxGroupGap,
  [`@media ${windows95Theme.media.mobile}`]: {
    gap: windows95Theme.metrics.mobile.checkboxGroupGap,
  },
}));

export const StyledCheckboxLabel = styled("label", {
  shouldForwardProp: (prop) => prop !== "disabled",
})<StyledCheckboxLabelProps>(({ disabled }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: windows95Theme.metrics.checkboxGap,
  minWidth: windows95Theme.metrics.checkboxTargetSize,
  minHeight: windows95Theme.metrics.checkboxTargetSize,
  color: disabled ? windows95Theme.colors.disabledText : windows95Theme.colors.buttonText,
  cursor: disabled ? "default" : "pointer",
  fontFamily: windows95Theme.typography.fontFamily,
  fontSize: windows95Theme.typography.fontSize,
  lineHeight: windows95Theme.typography.lineHeight,
  userSelect: "none",
  [`@media ${windows95Theme.media.mobile}`]: {
    minWidth: windows95Theme.metrics.mobile.checkboxTargetSize,
    minHeight: windows95Theme.metrics.mobile.checkboxTargetSize,
    gap: windows95Theme.metrics.mobile.checkboxGap,
    fontSize: windows95Theme.typography.mobile.fontSize,
    lineHeight: windows95Theme.typography.mobile.lineHeight,
  },
}));

export const StyledCheckboxInput = styled("input")({
  appearance: "none",
  display: "grid",
  width: windows95Theme.metrics.checkboxSize,
  height: windows95Theme.metrics.checkboxSize,
  flex: "0 0 auto",
  margin: 0,
  placeContent: "center",
  border: `${windows95Theme.metrics.inputBorderWidth} solid ${windows95Theme.colors.darkShadow}`,
  borderRadius: 0,
  background: windows95Theme.colors.buttonFace,
  boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.shadow}, inset -1px -1px 0 ${windows95Theme.colors.light}`,
  cursor: "inherit",

  "&::after": {
    width: windows95Theme.metrics.checkboxMarkWidth,
    height: windows95Theme.metrics.checkboxMarkHeight,
    border: `solid ${windows95Theme.colors.darkShadow}`,
    borderWidth: `0 ${windows95Theme.metrics.checkboxMarkBorderWidth} ${windows95Theme.metrics.checkboxMarkBorderWidth} 0`,
    content: '""',
    transform: "rotate(45deg) scale(0)",
    transformOrigin: "center",
  },
  "&:checked::after": {
    transform: "rotate(45deg) scale(1)",
  },
  "&:focus-visible": {
    outline: `${windows95Theme.metrics.focusOutlineWidth} dotted ${windows95Theme.colors.darkShadow}`,
    outlineOffset: windows95Theme.metrics.checkboxFocusOutlineOffset,
  },
  "&:disabled": {
    background: windows95Theme.colors.light,
    boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.highlight}, inset -1px -1px 0 ${windows95Theme.colors.shadow}`,
    cursor: "default",
  },
  "&:disabled::after": {
    borderColor: windows95Theme.colors.disabledText,
  },
  [`@media ${windows95Theme.media.mobile}`]: {
    width: windows95Theme.metrics.mobile.checkboxSize,
    height: windows95Theme.metrics.mobile.checkboxSize,
    "&::after": {
      width: windows95Theme.metrics.mobile.checkboxMarkWidth,
      height: windows95Theme.metrics.mobile.checkboxMarkHeight,
    },
  },
});
