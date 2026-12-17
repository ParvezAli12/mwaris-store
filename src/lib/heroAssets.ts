import { existsSync } from "node:fs";
import path from "node:path";

// Returns the public URL of a file inside /public (for example "logo.png"), or null if it is not there yet.
export function publicAsset(file: string): string | null {
  return existsSync(path.join(process.cwd(), "public", file)) ? `/${file}` : null;
}

// Same, for files in /public/hero.
export function heroAsset(name: string): string | null {
  return publicAsset(`hero/${name}`);
}
