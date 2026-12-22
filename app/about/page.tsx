import type { Metadata } from "next";
import Image from "next/image";

import CornerBrackets from "@/app/components/CornerBrackets";
import MapPin from "@/app/components/MapPin";
import { hobbyColumns, intro, type Hobby, type Photo } from "@/app/data/about";

export const metadata: Metadata = {
  title: "About | Bode Cooper",
};

/** A cropped photo framed by gold corner brackets, with a location pin. */
function FramedPhoto({ photo, sizes, preload }: { photo: Photo; sizes: string; preload?: boolean }) {
  const { src, alt, aspect, position, pin } = photo;
  return (
    <div className="relative w-full" style={{ aspectRatio: aspect }}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        className="object-cover"
        style={position ? { objectPosition: position } : undefined}
      />
      <CornerBrackets />
      <MapPin {...pin} />
    </div>
  );
}

function HobbyCard({ title, photo, before, link, after }: Hobby) {
  return (
    <article className="flex flex-col gap-2.5 bg-card p-4 text-black">
      <h3 className="text-heading font-black">{title}</h3>
      <FramedPhoto photo={photo} sizes="(min-width: 1024px) 50vw, 100vw" />
      <p className="text-body">
        {before}
        {link && (
          <a href={link.href} target="_blank" rel="noopener noreferrer" className="underline">
            {link.label}
          </a>
        )}
        {after}
      </p>
    </article>
  );
}

export default function About() {
  return (
    <>
      <section className="flex flex-col items-center gap-8 px-6 py-16 lg:flex-row lg:px-16">
        <div className="flex flex-1 flex-col gap-8 text-black">
          <h1 className="text-logo font-bold">{intro.heading}</h1>
          <div className="flex max-w-[634px] flex-col gap-[1lh] text-body">
            {intro.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
        <div className="w-full flex-1">
          <FramedPhoto photo={intro.photo} sizes="(min-width: 1024px) 50vw, 100vw" preload />
        </div>
      </section>

      <h2 className="px-6 text-logo font-bold text-black lg:px-16">Outside of software</h2>

      <section className="flex flex-col items-start gap-2.5 px-6 py-8 lg:flex-row lg:gap-16 lg:px-16">
        {hobbyColumns.map((column, i) => (
          <div key={i} className="flex w-full flex-1 flex-col gap-2.5">
            {column.map((hobby) => (
              <HobbyCard key={hobby.title} {...hobby} />
            ))}
          </div>
        ))}
      </section>
    </>
  );
}
