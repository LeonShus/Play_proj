import styled from "@emotion/styled";
import { Link as RouterLink } from "react-router-dom";

import { windows95Theme } from "../../theme";

export type StyledLinkProps = {
  disabled?: boolean;
  size?: "default" | "compact";
  underline?: "always" | "hover" | "none";
};

export const StyledLink = styled(RouterLink, {
  shouldForwardProp: (prop) => prop !== "disabled" && prop !== "size" && prop !== "underline",
})<StyledLinkProps>(({ disabled = false, size = "default", underline = "always" }) => ({
  display: "inline-flex",
  minHeight:
    size === "compact"
      ? windows95Theme.metrics.buttonCompactHeight
      : windows95Theme.metrics.linkMinHeight,
  alignItems: "center",
  paddingInline: windows95Theme.metrics.linkPaddingInline,
  border: 0,
  borderRadius: 0,
  background: "transparent",
  color: disabled ? windows95Theme.colors.disabledText : windows95Theme.colors.titleBar,
  cursor: disabled ? "default" : "pointer",
  fontFamily: windows95Theme.typography.fontFamily,
  fontSize: windows95Theme.typography.fontSize,
  lineHeight: windows95Theme.typography.lineHeight,
  textDecoration: underline === "always" ? "underline" : "none",
  textUnderlineOffset: "2px",
  userSelect: "none",

  "&:hover:not([aria-disabled='true'])": {
    color: windows95Theme.colors.titleBar,
    textDecoration: underline === "none" ? "none" : "underline",
  },
  "&:focus-visible": {
    outline: `1px dotted ${windows95Theme.colors.darkShadow}`,
    outlineOffset: "1px",
  },
  "&[aria-disabled='true']": {
    color: windows95Theme.colors.disabledText,
    cursor: "default",
    textDecoration: "none",
    textShadow: `1px 1px 0 ${windows95Theme.colors.highlight}`,
  },
  [`@media ${windows95Theme.media.mobile}`]: {
    minHeight:
      size === "compact"
        ? windows95Theme.metrics.mobile.buttonCompactHeight
        : windows95Theme.metrics.mobile.linkMinHeight,
    paddingInline: windows95Theme.metrics.mobile.linkPaddingInline,
    fontSize: windows95Theme.typography.mobile.fontSize,
    lineHeight: windows95Theme.typography.mobile.lineHeight,
  },
  "@media (forced-colors: active)": {
    forcedColorAdjust: "none",
  },
}));
