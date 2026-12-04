/**
 * An image, or a silent looping video when the path ends in .mp4.
 * A video's poster is the same path ending in .jpg (public/videos/name.jpg).
 * Videos play on their own unless autoPlay is false (cards play theirs on hover: CardMedia.tsx).
 */
export const isVideo = (src: string) => /\.mp4$/i.test(src);
export const posterFor = (src: string) => src.replace(/\.mp4$/i, ".jpg");

export default function Media({
  src,
  alt = "",
  className,
  lazy = false,
  autoPlay = true,
}: {
  src: string;
  alt?: string;
  className?: string;
  lazy?: boolean;
  autoPlay?: boolean;
}) {
  if (isVideo(src)) {
    return (
      <video
        className={className}
        src={src}
        poster={posterFor(src)}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        autoPlay={autoPlay}
        muted
        loop
        playsInline
        preload={lazy ? "none" : "metadata"}
      />
    );
  }
  return <img className={className} src={src} alt={alt} loading={lazy ? "lazy" : undefined} />;
}
