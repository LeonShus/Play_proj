import { ThemeProvider } from "@emotion/react";
import type { PropsWithChildren } from "react";

import { Toaster, windows95Theme } from "@/shared/ui/windows95";

import { LayoutContext, layoutContextValue } from "./layout-context";
import { StyledAppLayout } from "./styled";

export function LayoutProvider({ children }: PropsWithChildren) {
  return (
    <ThemeProvider theme={windows95Theme}>
      <Toaster>
        <LayoutContext.Provider value={layoutContextValue}>
          <StyledAppLayout>{children}</StyledAppLayout>
        </LayoutContext.Provider>
      </Toaster>
    </ThemeProvider>
  );
}
