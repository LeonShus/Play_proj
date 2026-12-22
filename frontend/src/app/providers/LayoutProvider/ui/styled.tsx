import styled from "@emotion/styled";

export const StyledAppLayout = styled("div")(({ theme }) => ({
  display: "flex",
  width: "100%",
  minWidth: 0,
  minHeight: "100dvh",
  flexDirection: "column",
  boxSizing: "border-box",
  background: theme.colors.desktop,
  color: theme.colors.windowText,
  fontFamily: theme.typography.fontFamily,
  fontSize: theme.typography.fontSize,
  lineHeight: theme.typography.lineHeight,

  [`@media ${theme.media.mobile}`]: {
    fontSize: theme.typography.mobile.fontSize,
    lineHeight: theme.typography.mobile.lineHeight,
  },
}));
