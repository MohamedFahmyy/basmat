import fs from "node:fs";
import path from "node:path";

/**
 * Checks whether a public asset exists on disk at build/request time.
 * Missing assets immediately render the Placeholder component without 404 requests;
 * dropping a real file into public/ enables it automatically.
 */
export function publicAssetExists(publicPath: string): boolean {
  const normalized = publicPath.replace(/^\/+/, "");
  const fullPath = path.join(process.cwd(), "public", normalized);
  return fs.existsSync(fullPath);
}

export function getAvailableAssets(paths: string[]): string[] {
  return paths.filter((assetPath) => publicAssetExists(assetPath));
}
