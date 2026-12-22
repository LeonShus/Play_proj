import styled from "@emotion/styled";

import { windows95Theme } from "../../theme";

export type StyledSelectProps = {
  width?: "auto" | "sm" | "md" | "lg" | "full";
};

export type StyledSelectTriggerProps = {
  invalid?: boolean;
};

export type StyledSelectOptionProps = {
  active?: boolean;
  disabled?: boolean;
};

export const StyledSelectRoot = styled("div", {
  shouldForwardProp: (prop) => prop !== "width",
})<StyledSelectProps>(({ width = "full" }) => ({
  position: "relative",
  display: "block",
  width: windows95Theme.metrics.inputWidth[width],
  minWidth: 0,
  fontFamily: windows95Theme.typography.fontFamily,
  fontSize: windows95Theme.typography.fontSize,
  lineHeight: windows95Theme.typography.lineHeight,
  [`@media ${windows95Theme.media.mobile}`]: {
    fontSize: windows95Theme.typography.mobile.fontSize,
    lineHeight: windows95Theme.typography.mobile.lineHeight,
  },
}));

export const StyledSelectTrigger = styled("button", {
  shouldForwardProp: (prop) => prop !== "invalid",
})<StyledSelectTriggerProps>(({ invalid }) => ({
  position: "relative",
  display: "flex",
  width: "100%",
  height: windows95Theme.metrics.selectHeight,
  alignItems: "center",
  minWidth: 0,
  padding: `0 ${windows95Theme.metrics.selectArrowWidth} 0 ${windows95Theme.metrics.selectPaddingInline}`,
  overflow: "hidden",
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
  cursor: "default",
  fontFamily: "inherit",
  fontSize: "inherit",
  lineHeight: "inherit",
  outline: "none",
  textAlign: "left",
  transition: "none",

  "&::before": {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    width: windows95Theme.metrics.selectArrowWidth,
    border: `${windows95Theme.metrics.inputBorderWidth} solid ${windows95Theme.colors.darkShadow}`,
    borderTopColor: windows95Theme.colors.highlight,
    borderRightColor: windows95Theme.colors.darkShadow,
    borderBottomColor: windows95Theme.colors.darkShadow,
    borderLeftColor: windows95Theme.colors.highlight,
    background: windows95Theme.colors.buttonFace,
    boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.light}, inset -1px -1px 0 ${windows95Theme.colors.shadow}`,
    content: '""',
  },
  "&::after": {
    position: "absolute",
    top: "50%",
    right: windows95Theme.metrics.selectArrowRight,
    width: 0,
    height: 0,
    borderTop: `${windows95Theme.metrics.selectArrowTriangle.top} solid ${windows95Theme.colors.darkShadow}`,
    borderRight: `${windows95Theme.metrics.selectArrowTriangle.horizontal} solid transparent`,
    borderLeft: `${windows95Theme.metrics.selectArrowTriangle.horizontal} solid transparent`,
    content: '""',
    transform: "translateY(-25%)",
  },
  "&:focus-visible": {
    outline: `${windows95Theme.metrics.focusOutlineWidth} dotted ${invalid ? windows95Theme.colors.error : windows95Theme.colors.darkShadow}`,
    outlineOffset: windows95Theme.metrics.focusOutlineOffset.input,
  },
  "&[aria-invalid='true']": {
    boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.error}, inset -1px -1px 0 ${windows95Theme.colors.errorHighlight}`,
  },
  "&[aria-invalid='true']:focus-visible": {
    outlineColor: windows95Theme.colors.error,
  },
  "&[aria-expanded='true']::before": {
    borderTopColor: windows95Theme.colors.darkShadow,
    borderRightColor: windows95Theme.colors.highlight,
    borderBottomColor: windows95Theme.colors.highlight,
    borderLeftColor: windows95Theme.colors.darkShadow,
    boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.shadow}, inset -1px -1px 0 ${windows95Theme.colors.light}`,
  },
  "&:disabled": {
    background: windows95Theme.colors.light,
    color: windows95Theme.colors.disabledText,
    textShadow: `1px 1px 0 ${windows95Theme.colors.highlight}`,
  },
  "&:disabled::before": {
    background: windows95Theme.colors.light,
  },
  "&:disabled::after": {
    borderTopColor: windows95Theme.colors.disabledText,
  },
  [`@media ${windows95Theme.media.mobile}`]: {
    height: windows95Theme.metrics.mobile.selectHeight,
    padding: `0 ${windows95Theme.metrics.mobile.selectArrowWidth} 0 ${windows95Theme.metrics.mobile.selectPaddingInline}`,
    fontSize: windows95Theme.typography.mobile.fontSize,
    lineHeight: windows95Theme.typography.mobile.lineHeight,
    "&::before": {
      width: windows95Theme.metrics.mobile.selectArrowWidth,
    },
    "&::after": {
      right: windows95Theme.metrics.mobile.selectArrowInset,
      borderTopWidth: windows95Theme.metrics.selectMobileArrowTriangle.top,
      borderRightWidth: windows95Theme.metrics.selectMobileArrowTriangle.horizontal,
      borderLeftWidth: windows95Theme.metrics.selectMobileArrowTriangle.horizontal,
    },
  },
}));

export const StyledSelectValue = styled("span")({
  display: "block",
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

export const StyledSelectDropdown = styled("div")({
  position: "absolute",
  top: `calc(100% + ${windows95Theme.metrics.selectDropdownOffset})`,
  right: 0,
  left: 0,
  zIndex: 10,
  maxHeight: windows95Theme.metrics.selectDropdownMaxHeight,
  overflowY: "auto",
  border: `${windows95Theme.metrics.inputBorderWidth} solid ${windows95Theme.colors.darkShadow}`,
  borderTopColor: windows95Theme.colors.darkShadow,
  borderRightColor: windows95Theme.colors.highlight,
  borderBottomColor: windows95Theme.colors.highlight,
  borderLeftColor: windows95Theme.colors.darkShadow,
  borderRadius: 0,
  background: windows95Theme.colors.window,
  boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.shadow}, inset -1px -1px 0 ${windows95Theme.colors.light}, 1px 1px 0 ${windows95Theme.colors.darkShadow}`,
  color: windows95Theme.colors.windowText,
  outline: "none",

  "&::-webkit-scrollbar": {
    width: windows95Theme.metrics.selectArrowWidth,
  },
  "&::-webkit-scrollbar-track": {
    background: windows95Theme.colors.buttonFace,
    boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.shadow}, inset -1px -1px 0 ${windows95Theme.colors.light}`,
  },
  "&::-webkit-scrollbar-thumb": {
    border: `${windows95Theme.metrics.inputBorderWidth} solid ${windows95Theme.colors.darkShadow}`,
    borderTopColor: windows95Theme.colors.highlight,
    borderLeftColor: windows95Theme.colors.highlight,
    background: windows95Theme.colors.buttonFace,
    boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.light}, inset -1px -1px 0 ${windows95Theme.colors.shadow}`,
  },
  scrollbarColor: `${windows95Theme.colors.buttonFace} ${windows95Theme.colors.buttonFace}`,
  [`@media ${windows95Theme.media.mobile}`]: {
    maxHeight: windows95Theme.metrics.mobile.selectDropdownMaxHeight,
  },
});

export const StyledSelectOption = styled("div", {
  shouldForwardProp: (prop) => prop !== "active" && prop !== "disabled",
})<StyledSelectOptionProps>(({ active }) => ({
  display: "flex",
  minHeight: windows95Theme.metrics.selectOptionHeight,
  alignItems: "center",
  padding: `0 ${windows95Theme.metrics.selectOptionPaddingInline}`,
  background: active ? windows95Theme.colors.titleBar : windows95Theme.colors.window,
  color: active ? windows95Theme.colors.titleBarText : windows95Theme.colors.windowText,
  cursor: "default",
  userSelect: "none",
  whiteSpace: "nowrap",

  "&[aria-disabled='true']": {
    color: windows95Theme.colors.disabledText,
    textShadow: `1px 1px 0 ${windows95Theme.colors.highlight}`,
  },
  "&:hover:not([aria-disabled='true'])": {
    background: windows95Theme.colors.titleBar,
    color: windows95Theme.colors.titleBarText,
  },
  [`@media ${windows95Theme.media.mobile}`]: {
    minHeight: windows95Theme.metrics.mobile.selectOptionHeight,
    paddingInline: windows95Theme.metrics.mobile.selectOptionPaddingInline,
    fontSize: windows95Theme.typography.mobile.fontSize,
    lineHeight: windows95Theme.typography.mobile.lineHeight,
  },
}));

export const StyledSelectEmpty = styled("div")({
  minHeight: windows95Theme.metrics.selectOptionHeight,
  padding: `0 ${windows95Theme.metrics.selectOptionPaddingInline}`,
  color: windows95Theme.colors.disabledText,
  lineHeight: windows95Theme.metrics.selectOptionHeight,
  whiteSpace: "nowrap",
  [`@media ${windows95Theme.media.mobile}`]: {
    minHeight: windows95Theme.metrics.mobile.selectOptionHeight,
    paddingInline: windows95Theme.metrics.mobile.selectOptionPaddingInline,
    fontSize: windows95Theme.typography.mobile.fontSize,
    lineHeight: windows95Theme.metrics.mobile.selectOptionHeight,
  },
});

export const StyledSelectHiddenInput = styled("input")({
  position: "absolute",
  width: "1px",
  height: "1px",
  padding: 0,
  margin: "-1px",
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  border: 0,
});
