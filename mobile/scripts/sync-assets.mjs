import { mkdir, copyFile, readdir } from "node:fs/promises";
import path from "node:path";

const repoRoot = path.resolve(import.meta.dirname, "..", "..");
const mobileRoot = path.resolve(import.meta.dirname, "..");

const sources = [
  {
    fromDir: path.join(repoRoot, "public", "fonts"),
    toDir: path.join(mobileRoot, "assets", "fonts"),
    filter: (name) => name.toLowerCase().endsWith(".ttf"),
  },
  {
    fromDir: path.join(repoRoot, "public"),
    toDir: path.join(mobileRoot, "assets", "images"),
    filter: (name) =>
      ["logo.png", "login-bg.png", "mail-verify.png", "finance.jpg"].includes(
        name
      ),
  },
];

async function copyDirFiltered({ fromDir, toDir, filter }) {
  await mkdir(toDir, { recursive: true });
  const items = await readdir(fromDir, { withFileTypes: true });
  const files = items.filter((d) => d.isFile()).map((d) => d.name);
  const selected = files.filter(filter);

  if (selected.length === 0) {
    console.warn(`[sync-assets] No files matched in ${fromDir}`);
    return;
  }

  await Promise.all(
    selected.map(async (name) => {
      await copyFile(path.join(fromDir, name), path.join(toDir, name));
      console.log(`[sync-assets] Copied ${name} -> ${toDir}`);
    })
  );
}

await Promise.all(sources.map(copyDirFiltered));
