import { useContext } from "react";

import { LayoutContext } from "./layout-context";

export function useLayoutContext() {
  const context = useContext(LayoutContext);

  if (!context) {
    throw new Error("useLayoutContext must be used within LayoutProvider");
  }

  return context;
}
