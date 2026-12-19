import { createLogger, defineConfig } from "vite";
import { zaakiyPlugin } from "@zaakiyjs/vite-plugin";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const logger = createLogger();
const originalWarn = logger.warn.bind(logger);
logger.warn = (msg, options) => {
  // Custom semantic CSS classes defined in src/styles/portfolio.css (zk-* and glass-*)
  // are intentionally styled in CSS rather than @zaakiyjs/styles utility tokens.
  if (
    msg.includes("[ZSTY_UNKNOWN_UTILITY]") &&
    (msg.includes("'zk-") || msg.includes("'glass-"))
  ) {
    return;
  }
  originalWarn(msg, options);
};

export default defineConfig({
  customLogger: logger,
  plugins: [zaakiyPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  esbuild: {
    drop: ["console", "debugger"],
  },
  build: {
    target: "es2022",
    minify: "esbuild",
    cssMinify: "esbuild",
    sourcemap: false,
    manifest: true,
    modulePreload: {
      polyfill: false,
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/@zaakiyjs/")) {
            return "zaakiy-runtime";
          }
          if (id.includes("/messages/")) {
            return "i18n-messages";
          }
          if (id.includes("/src/content/")) {
            return "content-data";
          }
          return undefined;
        },
      },
    },
  },
});
