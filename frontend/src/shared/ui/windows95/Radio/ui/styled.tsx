import styled from "@emotion/styled";

import { windows95Theme } from "../../theme";

export type StyledRadioGroupProps = {
  orientation?: "horizontal" | "vertical";
};

export type StyledRadioLabelProps = {
  disabled?: boolean;
};

export const StyledRadioGroup = styled("div", {
  shouldForwardProp: (prop) => prop !== "orientation",
})<StyledRadioGroupProps>(({ orientation = "horizontal" }) => ({
  display: "flex",
  flexDirection: orientation === "vertical" ? "column" : "row",
  flexWrap: orientation === "vertical" ? "nowrap" : "wrap",
  gap: windows95Theme.metrics.radioGroupGap,
  [`@media ${windows95Theme.media.mobile}`]: {
    gap: windows95Theme.metrics.mobile.radioGroupGap,
  },
}));

export const StyledRadioLabel = styled("label", {
  shouldForwardProp: (prop) => prop !== "disabled",
})<StyledRadioLabelProps>(({ disabled }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: windows95Theme.metrics.radioGap,
  minWidth: windows95Theme.metrics.radioTargetSize,
  minHeight: windows95Theme.metrics.radioTargetSize,
  color: disabled ? windows95Theme.colors.disabledText : windows95Theme.colors.buttonText,
  cursor: disabled ? "default" : "pointer",
  fontFamily: windows95Theme.typography.fontFamily,
  fontSize: windows95Theme.typography.fontSize,
  lineHeight: windows95Theme.typography.lineHeight,
  userSelect: "none",
  [`@media ${windows95Theme.media.mobile}`]: {
    minWidth: windows95Theme.metrics.mobile.radioTargetSize,
    minHeight: windows95Theme.metrics.mobile.radioTargetSize,
    gap: windows95Theme.metrics.mobile.radioGap,
    fontSize: windows95Theme.typography.mobile.fontSize,
    lineHeight: windows95Theme.typography.mobile.lineHeight,
  },
}));

export const StyledRadioInput = styled("input")({
  appearance: "none",
  display: "grid",
  width: windows95Theme.metrics.radioSize,
  height: windows95Theme.metrics.radioSize,
  flex: "0 0 auto",
  margin: 0,
  placeContent: "center",
  border: `${windows95Theme.metrics.inputBorderWidth} solid ${windows95Theme.colors.darkShadow}`,
  borderRadius: "50%",
  background: windows95Theme.colors.buttonFace,
  boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.shadow}, inset -1px -1px 0 ${windows95Theme.colors.light}`,
  cursor: "inherit",

  "&::after": {
    width: windows95Theme.metrics.radioDotSize,
    height: windows95Theme.metrics.radioDotSize,
    borderRadius: "50%",
    background: windows95Theme.colors.darkShadow,
    content: '""',
    transform: "scale(0)",
  },
  "&:checked::after": {
    transform: "scale(1)",
  },
  "&:focus-visible": {
    outline: `${windows95Theme.metrics.focusOutlineWidth} dotted ${windows95Theme.colors.darkShadow}`,
    outlineOffset: windows95Theme.metrics.radioFocusOutlineOffset,
  },
  "&:disabled": {
    background: windows95Theme.colors.light,
    boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.highlight}, inset -1px -1px 0 ${windows95Theme.colors.shadow}`,
    cursor: "default",
  },
  "&:disabled::after": {
    background: windows95Theme.colors.disabledText,
  },
  [`@media ${windows95Theme.media.mobile}`]: {
    width: windows95Theme.metrics.mobile.radioSize,
    height: windows95Theme.metrics.mobile.radioSize,
    "&::after": {
      width: windows95Theme.metrics.mobile.radioDotSize,
      height: windows95Theme.metrics.mobile.radioDotSize,
    },
  },
});
