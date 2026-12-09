import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";
import codspeedPlugin from "@codspeed/vitest-plugin";

// Benchmark React's production build, the one Next.js uses to render pages
// in production. Vitest otherwise sets NODE_ENV to "test", which loads the
// much slower development build.
process.env.NODE_ENV = "production";

export default defineConfig({
  plugins: [codspeedPlugin()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL(".", import.meta.url)),
    },
  },
  test: {
    benchmark: {
      // The module runner wraps imports of the app's own modules in getters.
      // The overhead is the same on every run, so comparisons stay valid.
      suppressExportGetterWarnings: true,
    },
  },
});
