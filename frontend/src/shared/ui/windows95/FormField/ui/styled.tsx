import styled from "@emotion/styled";

import { windows95Theme } from "../../theme";

export const StyledFormField = styled("div")({
  display: "flex",
  width: "100%",
  minWidth: 0,
  flexDirection: "column",
  gap: windows95Theme.metrics.stackGap.xs,
  color: windows95Theme.colors.windowText,
  fontFamily: windows95Theme.typography.fontFamily,
  fontSize: windows95Theme.typography.fontSize,
  lineHeight: windows95Theme.typography.lineHeight,

  [`@media ${windows95Theme.media.mobile}`]: {
    gap: windows95Theme.metrics.mobile.stackGap.xs,
    fontSize: windows95Theme.typography.mobile.fontSize,
    lineHeight: windows95Theme.typography.mobile.lineHeight,
  },
});

export const StyledFormFieldLabel = styled("label")({
  display: "block",
  color: windows95Theme.colors.windowText,
  fontFamily: windows95Theme.typography.fontFamily,
  fontSize: "inherit",
  lineHeight: "inherit",
});

export const StyledFormFieldRequired = styled("span")({
  color: windows95Theme.colors.error,
});

export const StyledFormFieldHint = styled("div")({
  color: windows95Theme.colors.shadow,
  fontFamily: windows95Theme.typography.fontFamily,
  fontSize: "inherit",
  lineHeight: "inherit",
});

export const StyledFormFieldError = styled("div")({
  display: "flex",
  alignItems: "flex-start",
  gap: windows95Theme.metrics.stackGap.xs,
  color: windows95Theme.colors.error,
  fontFamily: windows95Theme.typography.fontFamily,
  fontSize: "inherit",
  fontWeight: 700,
  lineHeight: "inherit",
});

export const StyledFormFieldErrorIcon = styled("span")({
  display: "inline-flex",
  width: windows95Theme.metrics.formFieldErrorIconSize,
  height: windows95Theme.metrics.formFieldErrorIconSize,
  flex: `0 0 ${windows95Theme.metrics.formFieldErrorIconSize}`,
  alignItems: "center",
  justifyContent: "center",
  marginTop: windows95Theme.metrics.formFieldErrorIconMarginTop,
  background: windows95Theme.colors.error,
  color: windows95Theme.colors.highlight,
  fontFamily: windows95Theme.typography.fontFamily,
  fontSize: windows95Theme.metrics.formFieldErrorIconFontSize,
  fontWeight: 700,
  lineHeight: 1,
});
