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
}));

export const StyledRadioLabel = styled("label", {
  shouldForwardProp: (prop) => prop !== "disabled",
})<StyledRadioLabelProps>(({ disabled }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: windows95Theme.metrics.radioGap,
  color: disabled ? windows95Theme.colors.disabledText : windows95Theme.colors.buttonText,
  cursor: disabled ? "default" : "pointer",
  fontFamily: windows95Theme.typography.fontFamily,
  fontSize: windows95Theme.typography.fontSize,
  lineHeight: windows95Theme.typography.lineHeight,
  userSelect: "none",
}));

export const StyledRadioInput = styled("input")({
  appearance: "none",
  display: "grid",
  width: windows95Theme.metrics.radioSize,
  height: windows95Theme.metrics.radioSize,
  flex: "0 0 auto",
  margin: 0,
  placeContent: "center",
  border: `1px solid ${windows95Theme.colors.darkShadow}`,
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
    outline: `1px dotted ${windows95Theme.colors.darkShadow}`,
    outlineOffset: "2px",
  },
  "&:disabled": {
    background: windows95Theme.colors.light,
    boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.highlight}, inset -1px -1px 0 ${windows95Theme.colors.shadow}`,
    cursor: "default",
  },
  "&:disabled::after": {
    background: windows95Theme.colors.disabledText,
  },
  "@media (forced-colors: active)": {
    forcedColorAdjust: "none",
  },
});
