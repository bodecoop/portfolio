import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/app/data/projects";
import cardBackground from "@/public/images/card-background.svg";

import CornerBrackets from "./CornerBrackets";
import PhoneMockup from "./PhoneMockup";
import Tag from "./Tag";

/**
 * Fixed 612px-wide card: the background SVG is a white sheet with a transparent
 * 580×338 cut-out, so the page background shows through the tinted preview window.
 * On phones the whole card is zoomed down to keep that geometry intact.
 */
export default function ProjectCard({ project }: { project: Project }) {
  const { slug, title, tags, description, tint, phones } = project;

  return (
    <Link
      href={`/projects/${slug}`}
      className="relative flex w-[612px] shrink-0 flex-col items-center gap-2.5 overflow-clip px-4 py-8 drop-shadow-card max-sm:[zoom:0.56]"
    >
      <Image
        src={cardBackground}
        alt=""
        className="absolute top-0 left-0 max-w-none"
        width={612}
        height={1102}
      />

      <div className="relative h-[338px] w-[580px] overflow-clip" style={{ backgroundColor: tint }}>
        {phones?.map((phone, i) => (
          <PhoneMockup key={i} phone={phone} alt={`${title} app screen ${i + 1}`} />
        ))}
        <CornerBrackets />
      </div>

      <div className="relative flex w-[580px] items-center justify-between">
        <h2 className="text-heading font-black text-black">{title}</h2>
        <div className="flex items-center gap-3">
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>

      <p className="relative w-[580px] text-body text-black">{description}</p>
    </Link>
  );
}
