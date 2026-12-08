import { access } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const buildId = join(root, ".next", "BUILD_ID");

async function main() {
  try {
    await access(buildId);
    // eslint-disable-next-line no-console
    console.log("smoke: .next/BUILD_ID present — build artifacts OK");
  } catch {
    console.error("smoke: run `npm run build` before smoke, or .next missing");
    process.exit(1);
  }
}

void main();
