// Builds a server-less demo of UMKM Copilot into ./out (for GitHub Pages or any static host).
// The API route is set aside during the build; answers come from the bundled demo programs,
// rendered live by the OpenUI renderer in the browser.
//   NEXT_PUBLIC_BASE_PATH=/umkm-copilot node scripts/build-static.mjs
import { execSync } from "node:child_process";
import { existsSync, renameSync, writeFileSync } from "node:fs";

const api = "src/app/api";
const parked = ".api-parked";
if (existsSync(api)) renameSync(api, parked);
try {
  execSync("npx next build", {
    stdio: "inherit",
    env: { ...process.env, STATIC_EXPORT: "1", NEXT_PUBLIC_STATIC_DEMO: "1" },
  });
  writeFileSync("out/.nojekyll", "");
} finally {
  if (existsSync(parked)) renameSync(parked, api);
}
