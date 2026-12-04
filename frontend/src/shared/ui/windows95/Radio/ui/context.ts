import { createContext } from "react";

import type { RadioGroupContextValue } from "./types";

export const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);
