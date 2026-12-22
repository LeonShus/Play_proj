import styled from "@emotion/styled";

import type { ToastPosition } from "./types";

export type StyledToasterProps = {
  position: ToastPosition;
};

export const StyledToaster = styled("div", {
  shouldForwardProp: (prop) => prop !== "position",
})<StyledToasterProps>(({ position, theme }) => {
  const [vertical, horizontal] = position.split("-") as [
    "top" | "bottom",
    "left" | "center" | "right",
  ];
  const horizontalStyles =
    horizontal === "center"
      ? { left: "50%", transform: "translateX(-50%)" }
      : horizontal === "left"
        ? { left: theme.metrics.toastViewportInset }
        : { right: theme.metrics.toastViewportInset };

  return {
    position: "fixed",
    top: vertical === "top" ? theme.metrics.toastViewportInset : undefined,
    right: horizontal === "right" ? theme.metrics.toastViewportInset : undefined,
    bottom: vertical === "bottom" ? theme.metrics.toastViewportInset : undefined,
    left: horizontalStyles.left,
    zIndex: theme.metrics.toastZIndex,
    display: "flex",
    width: theme.metrics.toastMaxWidth,
    maxWidth: `calc(100vw - ${theme.metrics.toastViewportInset} - ${theme.metrics.toastViewportInset})`,
    flexDirection: "column",
    gap: theme.metrics.stackGap.sm,
    alignItems:
      horizontal === "center" ? "center" : horizontal === "left" ? "flex-start" : "flex-end",
    pointerEvents: "none",
    transform: horizontalStyles.transform,

    [`@media ${theme.media.mobile}`]: {
      top: vertical === "top" ? theme.metrics.mobile.toastViewportInset : undefined,
      right: horizontal === "right" ? theme.metrics.mobile.toastViewportInset : undefined,
      bottom: vertical === "bottom" ? theme.metrics.mobile.toastViewportInset : undefined,
      left:
        horizontal === "center"
          ? "50%"
          : horizontal === "left"
            ? theme.metrics.mobile.toastViewportInset
            : undefined,
      maxWidth: `calc(100vw - ${theme.metrics.mobile.toastViewportInset} - ${theme.metrics.mobile.toastViewportInset})`,
    },
  };
});

export const StyledToastItem = styled("div")({
  width: "100%",
  pointerEvents: "auto",
});
