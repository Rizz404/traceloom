import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  // Starting PGlite alone takes 2 to 5 seconds.
  test: { testTimeout: 30_000, hookTimeout: 30_000 },
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
