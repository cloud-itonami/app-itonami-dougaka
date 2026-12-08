import { fileURLToPath } from "node:url";
import type { PluginOption } from "vite";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { evaluateOsdkReactUiux, formatReportText } from "./scripts/ontologic-uiux-gate";

function ontologicUiuxBuildGate(): PluginOption {
  let rootDir = process.cwd();
  let isBuild = false;
  return {
    name: "itonami-osdk-react-uiux-gate",
    configResolved(config) {
      rootDir = config.root;
      isBuild = config.command === "build";
    },
    buildStart() {
      const report = evaluateOsdkReactUiux(rootDir);
      const summary = formatReportText(report);
      if (report.evaluation.verdict === "fail") {
        if (isBuild) this.error(summary);
        else this.warn(summary);
      } else if (isBuild) {
        console.log(summary);
      }
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [react(), ontologicUiuxBuildGate()],
  resolve: {
    alias: {
      "@itonami/dougaka-sdk": fileURLToPath(new URL("../sdk/index.ts", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
  },
});
