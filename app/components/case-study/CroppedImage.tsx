import Image, { type StaticImageData } from "next/image";

/** Figma image-fill crop: the image's box as percentages of the frame that clips it. */
export type Crop = { left: string; top: string; width: string; height: string };

/**
 * An image filling its frame the way Figma's "crop" fill does. Without a crop it
 * behaves like object-fit: cover. Size and shape the frame with `className`.
 */
export default function CroppedImage({
  src,
  alt,
  crop,
  sizes,
  className = "",
  style,
}: {
  src: StaticImageData;
  alt: string;
  crop?: Crop;
  sizes: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={style}>
      {crop ? (
        <Image src={src} alt={alt} sizes={sizes} className="absolute max-w-none" style={crop} />
      ) : (
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      )}
    </div>
  );
}
