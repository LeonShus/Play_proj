import "@emotion/react";

import type { Windows95Theme } from "./theme";

declare module "@emotion/react" {
  interface Theme extends Windows95Theme {}
}
