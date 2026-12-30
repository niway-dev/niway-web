import { defineConfig, esmExternalRequirePlugin } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import { resolve } from "node:path";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    tsconfigPaths(),
    react(),
    dts({
      entryRoot: "src",
      outDir: "dist",
      insertTypesEntry: true,
    }),
    // Some bundled CommonJS dependencies call `require("react")`. Rolldown keeps
    // that call for externals, and it throws in the Worker, which has no
    // `require`. This plugin turns it into an import. The externals must be
    // listed here and not in `rollupOptions.external`, or it never sees them.
    esmExternalRequirePlugin({
      external: ["react", "react-dom", "react/jsx-runtime"],
    }),
  ],
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
  build: {
    lib: {
      entry: "src/index.ts",
      name: "WebUI",
      fileName: (format) => `index.${format}.js`,
      formats: ["es"],
    },
    rollupOptions: {
      output: {
        preserveModules: false,
      },
    },
    sourcemap: true,
    outDir: "dist",
    emptyOutDir: true,
    minify: false,
  },
});
