"use client";

import { useEffect, useRef } from "react";
import Media, { isVideo, posterFor } from "./Media";

/**
 * A project card's image or video, with three shapes tucked behind it.
 * Hovering (or focusing) the card slides the shapes out from behind the media and,
 * for a video, plays it. Leaving pauses the video and the shapes slide back behind it.
 * Portrait media (a phone screenshot) is shown whole at the frame's full height, centred, rather than cropped.
 * Shape colors come from the --accent tokens and rotate from card to card (see CARD MEDIA in globals.css).
 */
export default function CardMedia({ src, alt, className, portrait = false }: { src: string; alt?: string; className?: string; portrait?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const video = el?.querySelector("video");
    const card = el?.closest<HTMLElement>(".card, .grid-card");
    if (!video || !card) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const play = () => {
      if (!still.matches) video.play().catch(() => {});
    };
    const pause = () => video.pause();
    // Fetch the video once its card is close to the screen, so its first frame is ready
    // before the first hover. Without this, the first play swaps the poster for a blank frame.
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        video.preload = "auto";
        near.disconnect();
      },
      { rootMargin: "300px" },
    );
    near.observe(card);
    const blur = (e: FocusEvent) => {
      if (!card.contains(e.relatedTarget as Node)) pause();
    };
    card.addEventListener("pointerenter", play);
    card.addEventListener("pointerleave", pause);
    card.addEventListener("focusin", play);
    card.addEventListener("focusout", blur);
    return () => {
      near.disconnect();
      card.removeEventListener("pointerenter", play);
      card.removeEventListener("pointerleave", pause);
      card.removeEventListener("focusin", play);
      card.removeEventListener("focusout", blur);
    };
  }, [src]);

  return (
    <div
      ref={wrap}
      className="card-media"
      data-portrait={portrait || undefined}
      style={isVideo(src) ? ({ "--poster": `url("${posterFor(src)}")` } as React.CSSProperties) : undefined}
    >
      <span className="card-shape card-shape-1" aria-hidden="true" />
      <span className="card-shape card-shape-2" aria-hidden="true" />
      <span className="card-shape card-shape-3" aria-hidden="true" />
      <Media className={className} src={src} alt={alt} lazy autoPlay={false} />
    </div>
  );
}
