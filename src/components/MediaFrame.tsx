import type { MediaAsset } from "@/data/site";
import Image from "next/image";

type MediaFrameProps = {
  media: MediaAsset;
  className?: string;
};

export function MediaFrame({ media, className = "" }: MediaFrameProps) {
  const sizes = className.includes("profile")
    ? "(max-width: 640px) 172px, (max-width: 820px) 205px, 260px"
    : className.includes("experience") || className.includes("project")
      ? "(max-width: 820px) calc(100vw - 40px), 520px"
    : className.includes("activity")
      ? "(max-width: 760px) calc(100vw - 40px), 500px"
      : className.includes("sport")
        ? "(max-width: 600px) calc(100vw - 32px), 390px"
        : "300px";

  if (media.src) {
    return (
      <div
        className={`media-frame ${media.fit === "contain" ? "media-contain" : ""} ${className}`.trim()}
      >
        <Image
          alt={media.alt}
          height={media.height}
          preload={className.includes("profile")}
          sizes={sizes}
          src={media.src}
          unoptimized={media.src.endsWith(".svg")}
          width={media.width}
        />
      </div>
    );
  }

  return (
    <div
      aria-label={`Image placeholder: ${media.placeholder}. ${media.recommendedSize}.`}
      className={`media-placeholder ${className}`.trim()}
      role="img"
    >
      <span>{media.placeholder}</span>
      <small>{media.recommendedSize}</small>
    </div>
  );
}
