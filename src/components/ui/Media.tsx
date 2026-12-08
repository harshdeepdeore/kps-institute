import Image from "next/image";
import { disclosure, getMedia, hasImage, type MediaKey } from "@/content/media";

interface MediaProps {
  id: MediaKey;
  /** Responsive sizes hint for next/image. */
  sizes: string;
  className?: string;
  /** Aspect ratio of the frame. Defaults to the registry ratio; "auto" lets the parent size it. */
  ratio?: string;
  /** Above-the-fold LCP image. */
  preload?: boolean;
  tone?: "light" | "dark";
  /** Where the disclosure tag sits inside the frame. */
  tag?: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "none";
  /** Override the focal point from the registry. */
  focus?: string;
}

const tagPosition = {
  "top-left": "top-3 left-3",
  "top-right": "top-3 right-3",
  "bottom-left": "bottom-3 left-3",
  "bottom-right": "bottom-3 right-3",
  none: "",
} as const;

/**
 * Every photograph on the site goes through this component.
 * It reads src/content/media.json and renders an optimised image. Stock photographs
 * and architectural visualisations always carry a small visible disclosure, so they are
 * never mistaken for KPS students, staff or facilities.
 */
export function Media({
  id,
  sizes,
  className = "",
  ratio,
  preload,
  tone = "light",
  tag = "bottom-left",
  focus,
}: MediaProps) {
  const asset = getMedia(id);
  const aspect = ratio ?? asset.ratio;
  const style = aspect === "auto" ? undefined : { aspectRatio: aspect };

  if (!hasImage(asset)) {
    return (
      <div
        className={`media-pending relative overflow-hidden ${className}`}
        data-tone={tone}
        style={style}
        role="img"
        aria-label={`Photograph to come: ${asset.subject}`}
      >
        <span className="label absolute top-4 left-4 max-w-[28ch] normal-case tracking-[0.04em] text-ink-muted">
          <span className="block uppercase tracking-[0.14em] text-gold-ink">Photograph to come</span>
          {asset.subject}
        </span>
      </div>
    );
  }

  const note = disclosure(asset);
  return (
    <div className={`relative overflow-hidden bg-navy-soft/10 ${className}`} style={style}>
      <Image
        src={asset.src}
        alt={asset.alt}
        fill
        sizes={sizes}
        quality={preload ? 85 : 70}
        preload={preload}
        loading={preload ? "eager" : "lazy"}
        className="object-cover"
        style={{ objectPosition: focus ?? asset.focus ?? "50% 50%" }}
      />
      {note && tag !== "none" && (
        <span
          className={`absolute ${tagPosition[tag]} w-max max-w-[calc(100%-1.5rem)] bg-navy-deep/80 px-2 py-1 text-[0.6rem] leading-[1.25] font-medium tracking-[0.08em] text-paper/90 uppercase`}
        >
          {note}
        </span>
      )}
    </div>
  );
}
