import registry from "./media.json";

/**
 * kps           — genuine KPS asset
 * visualisation — KPS architectural render; always captioned "Architectural Visualisation"
 * stock         — licensed stock photograph; always captioned "Representative Image"
 * pending       — no image yet; renders a labelled placeholder
 */
export type MediaStatus = "kps" | "visualisation" | "stock" | "pending";

export interface MediaAsset {
  subject: string;
  folder: string;
  /** Natural aspect ratio of the layout slot, e.g. "4/5". */
  ratio: string;
  src?: string;
  width?: number;
  height?: number;
  alt: string;
  /** object-position focal point, e.g. "50% 30%". */
  focus?: string;
  status: MediaStatus;
  creator?: string;
  creatorUrl?: string;
  source?: string;
  license?: string;
  licenseUrl?: string;
  original?: string;
}

type Registry = Record<string, MediaAsset>;

const entries = Object.fromEntries(
  Object.entries(registry).filter(([key]) => !key.startsWith("$")),
) as Registry;

export type MediaKey = Exclude<keyof typeof registry, "$comment">;

export function getMedia(key: MediaKey): MediaAsset {
  const asset = entries[key];
  if (!asset) throw new Error(`Unknown media key: ${key}`);
  return asset;
}

export function hasImage(asset: MediaAsset): asset is MediaAsset & {
  src: string;
  width: number;
  height: number;
} {
  return Boolean(asset.src && asset.width && asset.height && asset.status !== "pending");
}

/** Short visible disclosure for non-KPS photography. */
export function disclosure(asset: MediaAsset): string | null {
  if (asset.status === "stock") return "Representative Image";
  if (asset.status === "visualisation") return "Architectural Visualisation";
  return null;
}

/** All third-party credits, de-duplicated, for the footer credits list. */
export function stockCredits() {
  const seen = new Set<string>();
  return Object.values(entries)
    .filter((a) => a.status === "stock" && a.source)
    .filter((a) => (seen.has(a.source!) ? false : (seen.add(a.source!), true)))
    .map((a) => ({
      subject: a.subject,
      creator: a.creator ?? "Unknown",
      source: a.source!,
      license: a.license ?? "",
      licenseUrl: a.licenseUrl,
    }));
}
