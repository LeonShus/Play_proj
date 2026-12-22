import styled from "@emotion/styled";

import { windows95Theme } from "../../theme";
import type { TabsOrientation } from "./context";

export type StyledTabsProps = {
  orientation?: TabsOrientation;
};

export type StyledTabsListProps = {
  orientation?: TabsOrientation;
};

export type StyledTabsTabProps = {
  active?: boolean;
};

export const StyledTabs = styled("div", {
  shouldForwardProp: (prop) => prop !== "orientation",
})<StyledTabsProps>(({ orientation = "horizontal" }) => ({
  display: orientation === "vertical" ? "flex" : "block",
  width: "100%",
  minWidth: 0,
  flexDirection: orientation === "vertical" ? "row" : undefined,
  color: windows95Theme.colors.windowText,
  fontFamily: windows95Theme.typography.fontFamily,
  fontSize: windows95Theme.typography.fontSize,
  lineHeight: windows95Theme.typography.lineHeight,

  [`@media ${windows95Theme.media.mobile}`]: {
    fontSize: windows95Theme.typography.mobile.fontSize,
    lineHeight: windows95Theme.typography.mobile.lineHeight,
  },
}));

export const StyledTabsList = styled("div", {
  shouldForwardProp: (prop) => prop !== "orientation",
})<StyledTabsListProps>(({ orientation = "horizontal" }) => ({
  display: "flex",
  minWidth: 0,
  flex: orientation === "vertical" ? "0 0 auto" : "0 1 auto",
  flexDirection: orientation === "vertical" ? "column" : "row",
  alignItems: orientation === "vertical" ? "stretch" : "flex-end",
  overflowX: orientation === "horizontal" ? "auto" : "hidden",
  overflowY: orientation === "vertical" ? "auto" : "hidden",
  padding: windows95Theme.metrics.tabsListPadding,
  background: windows95Theme.colors.buttonFace,
  scrollbarColor: `${windows95Theme.colors.shadow} ${windows95Theme.colors.buttonFace}`,

  ...(orientation === "vertical"
    ? {
        width: "auto",
        padding: windows95Theme.metrics.tabsListVerticalPadding,
      }
    : {}),

  [`@media ${windows95Theme.media.mobile}`]: {
    padding:
      orientation === "vertical"
        ? windows95Theme.metrics.mobile.tabsListVerticalPadding
        : windows95Theme.metrics.mobile.tabsListPadding,
  },
}));

export const StyledTabsTab = styled("button", {
  shouldForwardProp: (prop) => prop !== "active",
})<StyledTabsTabProps>(({ active = false }) => ({
  position: "relative",
  display: "inline-flex",
  minWidth: windows95Theme.metrics.tabsTabMinWidth,
  height: windows95Theme.metrics.tabsTabHeight,
  flex: "0 0 auto",
  alignItems: "center",
  justifyContent: "center",
  padding: `0 ${windows95Theme.metrics.tabsTabPaddingInline}`,
  border: `${windows95Theme.metrics.paperBorderWidth} solid ${windows95Theme.colors.darkShadow}`,
  borderTopColor: windows95Theme.colors.highlight,
  borderRightColor: windows95Theme.colors.darkShadow,
  borderBottomColor: active ? windows95Theme.colors.buttonFace : windows95Theme.colors.darkShadow,
  borderLeftColor: windows95Theme.colors.highlight,
  borderRadius: 0,
  background: windows95Theme.colors.buttonFace,
  boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.light}, inset -1px -1px 0 ${windows95Theme.colors.shadow}`,
  color: windows95Theme.colors.buttonText,
  cursor: "default",
  fontFamily: windows95Theme.typography.fontFamily,
  fontSize: "inherit",
  lineHeight: "inherit",
  whiteSpace: "nowrap",
  userSelect: "none",
  zIndex: active ? 1 : 0,

  "&:not(:first-of-type)": {
    marginInlineStart: "-1px",
  },
  "&:hover:not(:disabled)": {
    background: windows95Theme.colors.buttonFace,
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
  },
  "&:disabled": {
    color: windows95Theme.colors.disabledText,
    cursor: "default",
    textShadow: `1px 1px 0 ${windows95Theme.colors.highlight}`,
  },
  [`@media ${windows95Theme.media.mobile}`]: {
    minWidth: windows95Theme.metrics.mobile.tabsTabMinWidth,
    height: windows95Theme.metrics.mobile.tabsTabHeight,
    paddingInline: windows95Theme.metrics.mobile.tabsTabPaddingInline,
  },
}));

export const StyledTabsPanel = styled("div")({
  display: "block",
  minWidth: 0,
  flex: "1 1 auto",
  padding: windows95Theme.metrics.paperPadding.md,
  border: `${windows95Theme.metrics.paperBorderWidth} solid ${windows95Theme.colors.darkShadow}`,
  borderTopColor: windows95Theme.colors.highlight,
  borderRightColor: windows95Theme.colors.darkShadow,
  borderBottomColor: windows95Theme.colors.darkShadow,
  borderLeftColor: windows95Theme.colors.highlight,
  borderRadius: 0,
  background: windows95Theme.colors.buttonFace,
  boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.light}, inset -1px -1px 0 ${windows95Theme.colors.shadow}`,
  color: windows95Theme.colors.buttonText,
  outline: "none",

  "&[hidden]": {
    display: "none",
  },

  "&:focus-visible": {
    outline: `${windows95Theme.metrics.focusOutlineWidth} dotted ${windows95Theme.colors.darkShadow}`,
    outlineOffset: `-${windows95Theme.metrics.focusInset}`,
  },
  [`@media ${windows95Theme.media.mobile}`]: {
    padding: windows95Theme.metrics.mobile.paperPadding.md,
  },
});
