import styled from "@emotion/styled";

import { windows95Theme } from "../../theme";

export type StyledDividerProps = {
  orientation?: "horizontal" | "vertical";
  size?: "thin" | "thick";
  spacing?: "none" | "xs" | "sm" | "md" | "lg";
  variant?: "raised" | "sunken";
};

export const StyledDivider = styled("div", {
  shouldForwardProp: (prop) =>
    prop !== "orientation" && prop !== "size" && prop !== "spacing" && prop !== "variant",
})<StyledDividerProps>(({ orientation = "horizontal", size = "thin", spacing = "md", variant }) => {
  const isSunken = variant === "sunken";
  const isVertical = orientation === "vertical";
  const thickness = windows95Theme.metrics.dividerThickness[size];
  const spacingValue = windows95Theme.metrics.dividerSpacing[spacing];
  const darkColor = isSunken ? windows95Theme.colors.darkShadow : windows95Theme.colors.highlight;
  const lightColor = isSunken ? windows95Theme.colors.highlight : windows95Theme.colors.darkShadow;

  return {
    display: "block",
    boxSizing: "border-box",
    flex: "0 0 auto",
    alignSelf: "stretch",
    ...(isVertical
      ? {
          width: thickness,
          minHeight: "0",
          marginInline: spacingValue,
          borderLeft: `${windows95Theme.metrics.dividerLineWidth} solid ${darkColor}`,
          borderRight: `${windows95Theme.metrics.dividerLineWidth} solid ${lightColor}`,
          background: size === "thick" ? windows95Theme.colors.shadow : "transparent",
        }
      : {
          width: "100%",
          height: thickness,
          minWidth: "0",
          marginBlock: spacingValue,
          borderTop: `${windows95Theme.metrics.dividerLineWidth} solid ${darkColor}`,
          borderBottom: `${windows95Theme.metrics.dividerLineWidth} solid ${lightColor}`,
          background: size === "thick" ? windows95Theme.colors.shadow : "transparent",
        }),
    [`@media ${windows95Theme.media.mobile}`]: {
      ...(isVertical
        ? { marginInline: windows95Theme.metrics.mobile.dividerSpacing[spacing] }
        : { marginBlock: windows95Theme.metrics.mobile.dividerSpacing[spacing] }),
    },
  };
});
