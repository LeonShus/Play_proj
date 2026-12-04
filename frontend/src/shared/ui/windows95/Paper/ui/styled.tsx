import styled from "@emotion/styled";

import { windows95Theme } from "../../theme";

export type StyledPaperProps = {
  padding?: "none" | "sm" | "md" | "lg";
  variant?: "raised" | "sunken" | "flat";
};

export const StyledPaper = styled("div", {
  shouldForwardProp: (prop) => prop !== "padding" && prop !== "variant",
})<StyledPaperProps>(({ padding = "md", variant }) => ({
  display: "block",
  padding: windows95Theme.metrics.paperPadding[padding],
  border: `${windows95Theme.metrics.paperBorderWidth} solid ${windows95Theme.colors.darkShadow}`,
  borderRadius: 0,
  background: windows95Theme.colors.buttonFace,
  color: windows95Theme.colors.buttonText,
  fontFamily: windows95Theme.typography.fontFamily,
  fontSize: windows95Theme.typography.fontSize,
  lineHeight: windows95Theme.typography.lineHeight,

  ...(variant === "sunken"
    ? {
        borderTopColor: windows95Theme.colors.darkShadow,
        borderRightColor: windows95Theme.colors.highlight,
        borderBottomColor: windows95Theme.colors.highlight,
        borderLeftColor: windows95Theme.colors.darkShadow,
        boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.shadow}, inset -1px -1px 0 ${windows95Theme.colors.light}`,
      }
    : variant === "flat"
      ? {
          borderColor: "transparent",
          boxShadow: "none",
        }
      : {
          borderTopColor: windows95Theme.colors.highlight,
          borderRightColor: windows95Theme.colors.darkShadow,
          borderBottomColor: windows95Theme.colors.darkShadow,
          borderLeftColor: windows95Theme.colors.highlight,
          boxShadow: `inset 1px 1px 0 ${windows95Theme.colors.light}, inset -1px -1px 0 ${windows95Theme.colors.shadow}`,
        }),

  [`@media ${windows95Theme.media.mobile}`]: {
    padding: windows95Theme.metrics.mobile.paperPadding[padding],
    fontSize: windows95Theme.typography.mobile.fontSize,
    lineHeight: windows95Theme.typography.mobile.lineHeight,
  },

  "@media (forced-colors: active)": {
    forcedColorAdjust: "none",
  },
}));
