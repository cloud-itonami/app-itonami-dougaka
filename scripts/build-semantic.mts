import { build } from "esbuild";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

await build({
  entryPoints: [fileURLToPath(new URL("../semantic/browser.mts", import.meta.url))],
  outfile: resolve(process.argv[2] ?? "out/semantic-studio.js"),
  bundle: true,
  platform: "browser",
  format: "esm",
  target: "es2022",
});
