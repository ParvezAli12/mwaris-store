import { existsSync } from "node:fs";
import path from "node:path";

// Returns the public URL of a file in /public/hero, or null if it has not been added yet.
export function heroAsset(name: string): string | null {
  return existsSync(path.join(process.cwd(), "public", "hero", name)) ? `/hero/${name}` : null;
}
