import { ThemeProvider } from "@emotion/react";
import styled from "@emotion/styled";
import type { JSX } from "react";

import { windows95Theme } from "../src/shared/ui/windows95/theme";

const StorybookLayoutSurface = styled("div")(({ theme }) => ({
  position: "absolute",
  inset: 0,
  width: "100%",
  minWidth: 0,
  minHeight: "100vh",
  boxSizing: "border-box",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: theme.metrics.mobile.paperPadding.md,
  background: theme.colors.desktop,
  color: theme.colors.buttonText,
  fontFamily: theme.typography.fontFamily,
  fontSize: theme.typography.fontSize,
  lineHeight: theme.typography.lineHeight,
  overflow: "auto",
}));

const StorybookLayoutContent = styled("div")({
  width: "100%",
  minWidth: 0,
  maxWidth: "640px",
  boxSizing: "border-box",
});

export function storybookLayout(Story: () => JSX.Element) {
  return (
    <ThemeProvider theme={windows95Theme}>
      <StorybookLayoutSurface>
        <StorybookLayoutContent>
          <Story />
        </StorybookLayoutContent>
      </StorybookLayoutSurface>
    </ThemeProvider>
  );
}
