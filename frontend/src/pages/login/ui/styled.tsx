import styled from "@emotion/styled";

export const StyledLoginPage = styled("main")(({ theme }) => ({
  display: "flex",
  width: "100%",
  minWidth: 0,
  minHeight: "100dvh",
  alignItems: "center",
  justifyContent: "center",
  boxSizing: "border-box",
  padding: theme.metrics.paperPadding.md,

  [`@media ${theme.media.mobile}`]: {
    padding: theme.metrics.mobile.paperPadding.md,
  },
}));

export const StyledLoginWindow = styled("div")({
  width: "100%",
  maxWidth: "400px",
  minWidth: 0,
});

export const StyledLoginBody = styled("div")(({ theme }) => ({
  padding: theme.metrics.paperPadding.lg,

  [`@media ${theme.media.mobile}`]: {
    padding: theme.metrics.mobile.paperPadding.lg,
  },
}));
