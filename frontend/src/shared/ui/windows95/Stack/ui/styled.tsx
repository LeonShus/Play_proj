import styled from "@emotion/styled";

import { windows95Theme } from "../../theme";

export type StackDirection = "column" | "row";
export type StackGap = "none" | "xs" | "sm" | "md" | "lg";
export type StackAlign = "stretch" | "start" | "center" | "end" | "baseline";
export type StackJustify = "start" | "center" | "end" | "between" | "around" | "evenly";

export type StyledStackProps = {
  align?: StackAlign;
  direction?: StackDirection;
  gap?: StackGap;
  justify?: StackJustify;
  mobileDirection?: StackDirection;
  wrap?: boolean;
};

const justifyContent: Record<StackJustify, string> = {
  around: "space-around",
  between: "space-between",
  center: "center",
  end: "flex-end",
  evenly: "space-evenly",
  start: "flex-start",
};

export const StyledStack = styled("div", {
  shouldForwardProp: (prop) =>
    prop !== "align" &&
    prop !== "direction" &&
    prop !== "gap" &&
    prop !== "justify" &&
    prop !== "mobileDirection" &&
    prop !== "wrap",
})<StyledStackProps>(
  ({
    align = "stretch",
    direction = "column",
    gap = "md",
    justify = "start",
    mobileDirection,
    wrap = false,
  }) => ({
    display: "flex",
    width: "100%",
    minWidth: 0,
    boxSizing: "border-box",
    flexDirection: direction,
    flexWrap: wrap ? "wrap" : "nowrap",
    alignItems: align,
    justifyContent: justifyContent[justify],
    gap: windows95Theme.metrics.stackGap[gap],

    ...(mobileDirection
      ? {
          [`@media ${windows95Theme.media.mobile}`]: {
            flexDirection: mobileDirection,
            gap: windows95Theme.metrics.mobile.stackGap[gap],
          },
        }
      : {}),
  }),
);
