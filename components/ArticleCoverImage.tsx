"use client";

import { useCallback, useState } from "react";
import PatchCard from "./PatchCard";

/**
 * Shows the article's own cover when one exists; otherwise the authored
 * patch card. A broken file falls back to the patch card too, so no article
 * ever renders a missing image.
 */
export default function ArticleCoverImage({
  src,
  alt,
  slug,
  no,
  variant = "card",
  className = "",
  priority = false,
}: {
  src?: string;
  alt: string;
  slug: string;
  no?: string;
  variant?: "card" | "banner";
  className?: string;
  priority?: boolean;
}) {
  const [broken, setBroken] = useState(false);

  // An image can fail before hydration attaches onError, so check on attach.
  const attach = useCallback((img: HTMLImageElement | null) => {
    if (img && img.complete && img.naturalWidth === 0) setBroken(true);
  }, []);

  const showPatch = !src || broken;

  return (
    <div
      className={`relative w-full overflow-hidden border border-panel-edge bg-panel-deep ${className}`}
    >
      {showPatch ? (
        <PatchCard slug={slug} no={no} variant={variant} label={alt} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={attach}
          src={src}
          alt={alt}
           width={1200}
           height={630}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onError={() => setBroken(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}
