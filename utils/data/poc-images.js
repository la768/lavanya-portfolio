import { readdirSync } from "node:fs";
import path from "node:path";

export function getPocImages() {
  const directory = path.join(process.cwd(), "public", "poc");
  try {
    return readdirSync(directory)
      .filter((file) => /\.(avif|gif|jpe?g|png|webp)$/i.test(file))
      .sort((a, b) => a.localeCompare(b));
  } catch {
    return [];
  }
}