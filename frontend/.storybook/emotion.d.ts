import "@emotion/react";

import type { Windows95Theme } from "../src/shared/ui/windows95/theme";

declare module "@emotion/react" {
  interface Theme extends Windows95Theme {}
}
