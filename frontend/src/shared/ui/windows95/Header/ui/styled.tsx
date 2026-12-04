import styled from "@emotion/styled";

import { windows95Theme } from "../../theme";

export const StyledHeader = styled("div")({
  display: "flex",
  width: "100%",
  minHeight: windows95Theme.metrics.headerHeight,
  alignItems: "center",
  gap: windows95Theme.metrics.headerGap,
  padding: `${windows95Theme.metrics.headerPaddingBlock} ${windows95Theme.metrics.headerPaddingEnd} ${windows95Theme.metrics.headerPaddingBlock} ${windows95Theme.metrics.headerPaddingStart}`,
  boxSizing: "border-box",
  background: windows95Theme.colors.titleBar,
  color: windows95Theme.colors.titleBarText,
  fontFamily: windows95Theme.typography.fontFamily,
  fontSize: windows95Theme.typography.fontSize,
  fontWeight: "bold",
  lineHeight: windows95Theme.typography.lineHeight,
  userSelect: "none",
  [`@media ${windows95Theme.media.mobile}`]: {
    minHeight: windows95Theme.metrics.mobile.headerHeight,
    gap: windows95Theme.metrics.mobile.headerGap,
    padding: `${windows95Theme.metrics.mobile.headerPaddingBlock} ${windows95Theme.metrics.mobile.headerPaddingEnd} ${windows95Theme.metrics.mobile.headerPaddingBlock} ${windows95Theme.metrics.mobile.headerPaddingStart}`,
    fontSize: windows95Theme.typography.mobile.fontSize,
    lineHeight: windows95Theme.typography.mobile.lineHeight,
  },

  "@media (forced-colors: active)": {
    forcedColorAdjust: "none",
  },
});

export const StyledHeaderTitle = styled("div")({
  minWidth: 0,
  flex: "1 1 auto",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

export const StyledHeaderControls = styled("div")({
  display: "flex",
  alignItems: "center",
  gap: windows95Theme.metrics.headerGap,
  flex: "0 0 auto",
});
