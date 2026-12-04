import styled from "@emotion/styled";
import type { JSX } from "react";

import { windows95Theme } from "../src/shared/ui/windows95/theme";

const StorybookLayoutSurface = styled("div")({
  position: "absolute",
  inset: 0,
  width: "100%",
  minWidth: 0,
  minHeight: "100vh",
  boxSizing: "border-box",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: windows95Theme.metrics.mobile.paperPadding.md,
  background: windows95Theme.colors.desktop,
  color: windows95Theme.colors.buttonText,
  fontFamily: windows95Theme.typography.fontFamily,
  fontSize: windows95Theme.typography.fontSize,
  lineHeight: windows95Theme.typography.lineHeight,
  overflow: "auto",
});

const StorybookLayoutContent = styled("div")({
  width: "100%",
  minWidth: 0,
  maxWidth: "640px",
  boxSizing: "border-box",
});

export function storybookLayout(Story: () => JSX.Element) {
  return (
    <StorybookLayoutSurface>
      <StorybookLayoutContent>
        <Story />
      </StorybookLayoutContent>
    </StorybookLayoutSurface>
  );
}
