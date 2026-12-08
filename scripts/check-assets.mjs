// Pre-build guard for the photograph registry (src/content/media.json).
// - Every image must exist on disk and have width, height and alt text.
// - Stock photographs must record creator, source URL and licence (the asset manifest).
// - KPS visualisations must record their source.
// - Regenerates docs/asset-manifest.md from the registry.
import { readFileSync, existsSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const registry = JSON.parse(readFileSync(join(root, "src/content/media.json"), "utf8"));

const errors = [];
const pending = [];
const rows = [];

for (const [key, a] of Object.entries(registry)) {
  if (key.startsWith("$")) continue;
  if (a.status === "pending") {
    pending.push(`  · ${key.padEnd(24)} ${a.folder.padEnd(15)} ${a.subject}`);
    continue;
  }
  if (!a.src) errors.push(`${key}: no src`);
  else if (!existsSync(join(root, "public", a.src))) errors.push(`${key}: file not found at public${a.src}`);
  if (!a.width || !a.height) errors.push(`${key}: width and height are required`);
  if (!a.alt?.trim()) errors.push(`${key}: alt text is required`);
  if (a.status === "stock") {
    for (const f of ["creator", "source", "license"]) if (!a[f]) errors.push(`${key}: stock image needs "${f}"`);
  }
  if (a.status === "visualisation" && !a.source) errors.push(`${key}: visualisation needs "source"`);
  rows.push(
    `| \`${key}\` | \`public${a.src}\` | ${a.status} | ${a.creator ?? ""} | ${a.license ?? ""} | ${a.source ? `[link](${a.source})` : ""} | \`${a.original ?? ""}\` |`,
  );
}

const manifest = `# Asset manifest

Generated from \`src/content/media.json\` by \`scripts/check-assets.mjs\` (runs on every build). Do not edit by hand.

- **kps**: genuine KPS asset.
- **visualisation**: an architectural render published by KPS, always captioned "Architectural Visualisation" on the site.
- **stock**: a licensed stock photograph, always captioned "Representative Image". These do not show KPS students, staff or facilities. Replace them with KPS photography as it becomes available (see \`docs/phase-1-requirements.md\`).

| Slot | Local file | Status | Creator | Licence | Source | Original |
|---|---|---|---|---|---|---|
${rows.join("\n")}
`;
writeFileSync(join(root, "docs/asset-manifest.md"), manifest);

if (pending.length) console.log(`\nSlots still without an image (${pending.length}):\n${pending.join("\n")}\n`);
if (errors.length) {
  console.error(`Asset check failed:\n${errors.map((e) => `  ✗ ${e}`).join("\n")}\n`);
  process.exit(1);
}
console.log(`Asset check passed (${rows.length} images). docs/asset-manifest.md updated.`);
