#!/usr/bin/env node
/**
 * Run Playwright evidence without a stale PLAYWRIGHT_BROWSERS_PATH (wrong arch / sandbox cache).
 */
import { spawnSync } from "node:child_process";

const env = { ...process.env };
delete env.PLAYWRIGHT_BROWSERS_PATH;

const r = spawnSync("npx", ["playwright", "test", ...process.argv.slice(2)], {
  stdio: "inherit",
  env,
  shell: process.platform === "win32",
});

process.exit(typeof r.status === "number" ? r.status : 1);
