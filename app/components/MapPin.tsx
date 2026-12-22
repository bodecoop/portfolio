import Image from "next/image";

import type { Pin } from "@/app/data/about";
import pin from "@/public/images/about/pin.svg";

// The label pill is revealed with clip-path: at rest it's clipped to a 22px circle (the
// pill's height) sitting on the pin's head; on hover the clip opens sideways into the full
// pill. The circle fades in fast so it reads as the head swelling, then the width eases out.
// Closing is quicker and the text leaves first, so the label never looks cut off.
// (Class names must stay literal strings so Tailwind can find them.)
const pill = [
  "absolute -top-0.75 left-1/2 flex h-5.5 -translate-x-1/2 items-center rounded-full bg-primary px-2",
  "font-title text-base leading-[normal] whitespace-nowrap text-white",
  "opacity-0 [clip-path:inset(0_calc(50%_-_11px)_round_11px)]",
  "[transition:clip-path_200ms_ease-in,opacity_150ms_ease-in_50ms]",
  "group-hover:opacity-100 group-hover:[clip-path:inset(0_0_round_11px)]",
  "group-hover:[transition:clip-path_500ms_cubic-bezier(0.22,1,0.36,1),opacity_100ms_linear]",
  "group-focus-visible:opacity-100 group-focus-visible:[clip-path:inset(0_0_round_11px)]",
  "group-focus-visible:[transition:clip-path_500ms_cubic-bezier(0.22,1,0.36,1),opacity_100ms_linear]",
  "motion-reduce:[clip-path:none] motion-reduce:[transition:opacity_150ms]",
].join(" ");

// The text rises into place just after the pill starts opening.
const text = [
  "translate-y-1 opacity-0 transition duration-150",
  "group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-150 group-hover:duration-300",
  "group-focus-visible:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:delay-150 group-focus-visible:duration-300",
  "motion-reduce:translate-y-0",
].join(" ");

/**
 * A 24px green map pin placed over a photo. On hover (or keyboard focus) its head
 * grows sideways into a pill-shaped label with the place name.
 */
export default function MapPin({ label, x, y }: Pin) {
  return (
    <span
      tabIndex={0}
      role="img"
      aria-label={label}
      // Shadow is applied in CSS (not baked into the SVG) so it renders crisply at any pixel density.
      className="group absolute size-6 outline-none drop-shadow-[1px_4px_4px_#00000066]"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      {/* The 24×30 pin is taller than its 24px box, overhanging 3px top and bottom. */}
      <Image src={pin} alt="" width={24} height={30} className="absolute -top-0.75 left-0 max-w-none" />
      <span className={pill}>
        <span className={text}>{label}</span>
      </span>
    </span>
  );
}
