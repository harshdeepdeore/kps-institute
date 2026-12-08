import Image from "next/image";
import Link from "next/link";
import { institute } from "@/content/institute";

/**
 * Crest + wordmark lockup.
 * The crest is cropped from the raster logo on kpsinstitute.org
 * (source kept in assets-source/logo/). Swap in the vector crest when it arrives.
 */
export function BrandMark({
  tone = "light",
  compact = false,
  size = "md",
}: {
  tone?: "light" | "dark";
  compact?: boolean;
  size?: "md" | "lg";
}) {
  const dark = tone === "dark";
  // Crest heights: footer 64px; header 48px (40px on phones), condensing to 38px (34px on phones).
  const crestClass = size === "lg" ? "h-16" : compact ? "h-[34px] md:h-[38px]" : "h-10 md:h-12";
  const { crest } = institute.logo;

  return (
    <Link
      href="/"
      className="group inline-flex shrink-0 items-center gap-3"
      aria-label={`${institute.name}, ${institute.city} — home`}
    >
      <Image
        src={crest.src}
        width={crest.width}
        height={crest.height}
        alt=""
        preload={size !== "lg"}
        className={`w-auto shrink-0 transition-[height] duration-500 ease-(--ease-editorial) ${crestClass}`}
      />
      <span className="flex items-center gap-3">
        <span
          className={`font-serif leading-none tracking-[-0.02em] transition-[font-size] duration-500 ${
            dark ? "text-paper" : "text-navy"
          } ${size === "lg" ? "text-[2.4rem]" : compact ? "text-[1.55rem] md:text-[1.7rem]" : "text-[1.75rem] md:text-[2rem]"}`}
        >
          KPS
        </span>
        {/* The caption sits beside the desktop menu only where both fit (from 84rem); the link's
            accessible name always carries the full institute name. */}
        <span
          className={`hidden border-l pl-3 text-[0.68rem] leading-[1.3] font-medium tracking-[0.08em] whitespace-nowrap uppercase sm:block ${
            size === "md" ? "lg:hidden min-[84rem]:block" : ""
          } ${
            dark ? "border-line-dark text-on-navy-muted" : "border-line text-ink-muted"
          }`}
        >
          Institute of Management
          <br />& Technology, Pune
        </span>
      </span>
    </Link>
  );
}
