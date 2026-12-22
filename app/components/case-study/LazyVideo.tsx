"use client";

import { useEffect, useRef } from "react";

/**
 * A muted, looping screen recording that only downloads and plays while it's on
 * screen (preload="none" until then), so a page of recordings doesn't load them all
 * up front. Respects prefers-reduced-motion by staying on the poster frame.
 */
export default function LazyVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {}); // play() rejects if interrupted; harmless
        else video.pause();
      },
      { rootMargin: "200px 0px" }, // start loading just before it scrolls in
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
      className="size-full object-cover"
    />
  );
}
