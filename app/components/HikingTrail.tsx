"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { TRAIL_DASH, TRAIL_PATH, TRAIL_VIEWBOX } from "@/app/data/trail";

/** Share of the scroll by which the dot reaches the footer, so it "beats" the scrollbar. */
const FINISH_AT = 0.95;
/** Path sampling resolution, in background-canvas pixels. */
const SAMPLE_STEP = 4;

type Samples = { lengths: Float32Array; maxY: Float32Array; total: number };

/**
 * Walks the path once and records, for each sampled length, the lowest point
 * the trail has reached so far. That running max only ever increases, so we can
 * binary-search it for "how much trail is there before it first reaches this
 * depth?" (used to find where the trail meets the footer).
 */
function sample(path: SVGPathElement): Samples {
  const total = path.getTotalLength();
  const count = Math.ceil(total / SAMPLE_STEP) + 1;
  const lengths = new Float32Array(count);
  const maxY = new Float32Array(count);
  let deepest = -Infinity;
  for (let i = 0; i < count; i++) {
    const length = Math.min(i * SAMPLE_STEP, total);
    deepest = Math.max(deepest, path.getPointAtLength(length).y);
    lengths[i] = length;
    maxY[i] = deepest;
  }
  return { lengths, maxY, total };
}

/** Trail length at which the trail first gets as deep as `y`. */
function lengthAtDepth({ lengths, maxY, total }: Samples, y: number) {
  if (y >= maxY[maxY.length - 1]) return total;
  let lo = 0;
  let hi = maxY.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (maxY[mid] < y) lo = mid + 1;
    else hi = mid;
  }
  return lengths[lo];
}

/**
 * The dashed hiking trail over the contour background. As the page scrolls, the
 * dot walks down the trail at a steady pace and the walked part turns solid
 * green. Progress runs along the trail from the dot's start to where the trail
 * first meets the footer, so the walk ends exactly where the visible trail does.
 */
export default function HikingTrail() {
  // The trail belongs to the home and About pages; project case studies show only the contour map.
  const hidden = usePathname().startsWith("/projects");
  return hidden ? null : <Trail />;
}

function Trail() {
  const svgRef = useRef<SVGSVGElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const walkedRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const trail = trailRef.current;
    const walked = walkedRef.current;
    const dot = dotRef.current;
    const footer = document.querySelector<HTMLElement>("[data-trail-end]");
    if (!svg || !trail || !walked || !dot || !footer) return;

    const samples = sample(trail);
    let frame = 0;

    const update = () => {
      frame = 0;
      // Reads first…
      const svgBox = svg.getBoundingClientRect();
      if (svgBox.width === 0) return; // hidden on small screens
      const scale = svgBox.width / TRAIL_VIEWBOX.width;
      const endY = (footer.getBoundingClientRect().top - svgBox.top + 20) / scale;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable <= 0 ? 1 : Math.min(1, window.scrollY / scrollable / FINISH_AT);

      // Walk at a constant speed along the trail, up to where it first meets the footer.
      const length = lengthAtDepth(samples, endY) * progress;
      const point = trail.getPointAtLength(length);

      // …then writes.
      walked.style.strokeDasharray = `${length} ${samples.total + 1}`;
      dot.setAttribute("transform", `translate(${point.x} ${point.y})`);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    // Page height changes (images loading, window resizing) move the footer.
    const observer = new ResizeObserver(schedule);
    observer.observe(document.documentElement);

    return () => {
      window.removeEventListener("scroll", schedule);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      aria-hidden
      viewBox={`0 0 ${TRAIL_VIEWBOX.width} ${TRAIL_VIEWBOX.height}`}
      // Same box as the CSS contour background in app/layout.tsx; the trail runs past 3000, so let it overflow.
      className="pointer-events-none absolute top-0 left-1/2 -z-10 aspect-1440/3000 w-[max(100%,1440px)] -translate-x-1/2 overflow-visible max-sm:hidden"
      fill="none"
    >
      <path ref={trailRef} d={TRAIL_PATH} className="stroke-black" strokeWidth={1} strokeDasharray={TRAIL_DASH} />
      <path ref={walkedRef} d={TRAIL_PATH} className="stroke-primary" strokeWidth={3} strokeDasharray="0 100000" />
      <circle
        ref={dotRef}
        r={7.5}
        className="fill-trail-dot stroke-white"
        strokeWidth={3}
        transform="translate(1063.75 176)"
      />
    </svg>
  );
}
