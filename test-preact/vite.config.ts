import { defineConfig } from "vite";

const preactBase =
  "/Users/kaiba/Projects/tp/assistant-ui/node_modules/.pnpm/preact@10.29.0/node_modules/preact";

export default defineConfig({
  resolve: {
    alias: {
      "react/jsx-runtime": `${preactBase}/jsx-runtime/dist/jsxRuntime.mjs`,
      "react/jsx-dev-runtime": `${preactBase}/jsx-runtime/dist/jsxRuntime.mjs`,
      "react-dom": `${preactBase}/compat/dist/compat.mjs`,
      react: `${preactBase}/compat/dist/compat.mjs`,
    },
  },
  build: {
    lib: {
      entry: "./test-imports.ts",
      formats: ["es"],
      fileName: "test",
    },
  },
});
