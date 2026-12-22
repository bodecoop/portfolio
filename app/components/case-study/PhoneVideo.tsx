import Image, { type StaticImageData } from "next/image";

import IPhoneFrame from "./IPhoneFrame";
import LazyVideo from "./LazyVideo";

/**
 * Files in public/ are served from the site root, so "public/videos/a.mp4",
 * "videos/a.mp4" and "/videos/a.mp4" all mean the URL "/videos/a.mp4".
 */
const publicUrl = (path: string) => "/" + path.replace(/^\/?(public\/)?/, "");

/**
 * A 292.8×600 iPhone playing a screen recording on loop (muted, like a GIF).
 * Until a recording is added, the poster still is shown instead.
 * Geometry from Figma: the 266×575 screen sits 13.3/12.8px inside the frame with 50px corners.
 */
export default function PhoneVideo({
  poster,
  video,
  label,
}: {
  poster: StaticImageData;
  /** Path under /public, e.g. "/videos/kria-discover.mp4". */
  video?: string;
  label: string;
}) {
  return (
    <div className="relative aspect-[292.81/600] w-[292.81px] max-w-full shrink-0 drop-shadow-[2px_4px_10px_#00000040]">
      <div className="absolute top-[2.13%] left-[4.545%] h-[95.83%] w-[90.91%] overflow-hidden rounded-[18.78%/8.7%] bg-black">
        {video ? (
          <LazyVideo src={publicUrl(video)} poster={poster.src} label={label} />
        ) : (
          <Image src={poster} alt={label} fill sizes="270px" className="object-cover" />
        )}
      </div>
      <IPhoneFrame sizes="310px" />
    </div>
  );
}
