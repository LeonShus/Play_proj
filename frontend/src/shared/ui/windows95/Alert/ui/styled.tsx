import styled from "@emotion/styled";

import { windows95Theme } from "../../theme";
import type { AlertVariant } from "./Alert";

export type StyledAlertProps = {
  variant?: AlertVariant;
};

export type StyledAlertIconProps = {
  variant?: AlertVariant;
};

export const StyledAlert = styled("div", {
  shouldForwardProp: (prop) => prop !== "variant",
})<StyledAlertProps>(({ variant = "info" }) => ({
  display: "flex",
  width: "100%",
  minWidth: 0,
  boxSizing: "border-box",
  alignItems: "flex-start",
  gap: windows95Theme.metrics.stackGap.sm,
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
  fontFamily: windows95Theme.typography.fontFamily,
  fontSize: windows95Theme.typography.fontSize,
  lineHeight: windows95Theme.typography.lineHeight,

  ...(variant
    ? {
        borderInlineStart: `${windows95Theme.metrics.alertAccentWidth} solid ${windows95Theme.colors.alert[variant].accent}`,
      }
    : {}),

  [`@media ${windows95Theme.media.mobile}`]: {
    gap: windows95Theme.metrics.mobile.stackGap.sm,
    padding: windows95Theme.metrics.mobile.paperPadding.md,
    fontSize: windows95Theme.typography.mobile.fontSize,
    lineHeight: windows95Theme.typography.mobile.lineHeight,
  },
}));

export const StyledAlertIcon = styled("span", {
  shouldForwardProp: (prop) => prop !== "variant",
})<StyledAlertIconProps>(({ variant = "info" }) => {
  const alertColors = windows95Theme.colors.alert[variant];

  return {
    display: "inline-flex",
    width: windows95Theme.metrics.alertIconSize,
    height: windows95Theme.metrics.alertIconSize,
    flex: "0 0 auto",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
    border: `${windows95Theme.metrics.paperBorderWidth} solid ${windows95Theme.colors.darkShadow}`,
    background: alertColors.iconBackground,
    boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.highlight}, inset -1px -1px 0 ${windows95Theme.colors.shadow}`,
    color: alertColors.iconText,
    fontFamily: windows95Theme.typography.fontFamily,
    fontSize: windows95Theme.metrics.alertIconFontSize,
    fontWeight: "bold",
    lineHeight: 1,

    [`@media ${windows95Theme.media.mobile}`]: {
      width: windows95Theme.metrics.mobile.alertIconSize,
      height: windows95Theme.metrics.mobile.alertIconSize,
      fontSize: windows95Theme.metrics.mobile.alertIconFontSize,
    },
  };
});

export const StyledAlertContent = styled("div")({
  display: "flex",
  minWidth: 0,
  flex: "1 1 auto",
  flexDirection: "column",
  gap: windows95Theme.metrics.stackGap.xs,
});

export const StyledAlertTitle = styled("div")({
  color: windows95Theme.colors.windowText,
  fontWeight: "bold",
});

export const StyledAlertMessage = styled("div")({
  minWidth: 0,
  overflowWrap: "anywhere",
});

export const StyledAlertClose = styled("div")({
  display: "flex",
  flex: "0 0 auto",
  marginInlineStart: "auto",
});
