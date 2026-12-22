import Image, { type StaticImageData } from "next/image";

import IPhoneFrame from "./IPhoneFrame";

/** One Figma pixel on the 1440px-wide hero canvas, scaled to the canvas's rendered width. */
const u = (n: number) => `calc(var(--u) * ${n})`;

export type Box = { x: number; y: number; w: number; h: number };

/** Places children at Figma coordinates on the canvas. */
function Placed({
  x, y, w, h, radius = 0, className = "", children,
}: Box & { radius?: number; className?: string; children?: React.ReactNode }) {
  return (
    <div
      className={`absolute ${className}`}
      style={{ left: u(x), top: u(y), width: u(w), height: u(h), borderRadius: radius ? u(radius) : undefined }}
    >
      {children}
    </div>
  );
}

export type CanvasLine = Box & { src: StaticImageData; flipY?: boolean };
export type CanvasCard = Box & { src: StaticImageData; alt: string; radius: number };
export type CanvasPhone = {
  frame: Box;
  screen: Box & { src: StaticImageData; alt: string; radius: number };
  /** Optional Figma image-fill crop of the screenshot (percentages of the screen box). */
  crop?: React.CSSProperties;
};

/**
 * The collage at the top of a case study, drawn at Figma's 1440×590 geometry and
 * scaled down uniformly with the viewport (every length is a multiple of --u).
 * Phones taller than the canvas are clipped at its bottom edge, as in Figma.
 */
export default function HeroCanvas({
  gradient,
  lines = [],
  cards = [],
  phones = [],
}: {
  /** Tailwind background classes for the full-width band. */
  gradient: string;
  lines?: CanvasLine[];
  cards?: CanvasCard[];
  phones?: CanvasPhone[];
}) {
  return (
    <section className={`overflow-clip ${gradient}`}>
      <div className="@container mx-auto w-full max-w-[1440px]">
        <div className="relative" style={{ "--u": "calc(100cqw / 1440)", height: u(590) } as React.CSSProperties}>
          {lines.map(({ src, flipY, ...box }, i) => (
            <Placed key={i} {...box} className={flipY ? "-scale-y-100" : ""}>
              <Image src={src} alt="" className="size-full max-w-none" />
            </Placed>
          ))}
          {cards.map(({ src, alt, ...box }) => (
            <Placed key={alt} {...box} className="overflow-hidden">
              <Image src={src} alt={alt} fill sizes="(min-width: 1440px) 240px, 17vw" className="object-cover" />
            </Placed>
          ))}
          {phones.map(({ frame, screen: { src, alt, ...screenBox }, crop }) => (
            <div key={alt}>
              <Placed {...screenBox} className="overflow-hidden">
                <Image
                  src={src}
                  alt={alt}
                  sizes="(min-width: 1440px) 270px, 19vw"
                  className={crop ? "absolute max-w-none" : "absolute inset-0 size-full object-cover"}
                  style={crop}
                />
              </Placed>
              <Placed {...frame} className="pointer-events-none">
                <IPhoneFrame sizes="(min-width: 1440px) 310px, 22vw" />
              </Placed>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
