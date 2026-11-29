import { describe, expect, it } from "vite-plus/test";

import { env } from "@/shared/lib/env";

describe("frontend bootstrap", () => {
  it("has a valid API URL", () => {
    expect(env.VITE_API_URL).toMatch(/^https?:\/\//);
  });
});
