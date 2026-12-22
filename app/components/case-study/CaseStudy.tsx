import Image from "next/image";

import CornerBrackets from "@/app/components/CornerBrackets";
import Tag from "@/app/components/Tag";
import rule from "@/public/images/rule.svg";

/* Building blocks shared by the project case-study pages. */

/** The page's main text column: 1184px wide at 1440 (128px side padding). */
export function Column({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`flex flex-col gap-16 px-6 py-8 lg:px-32 ${className}`}>{children}</div>;
}

/** A titled block: bold heading, then content 16px below. */
export function Section({
  title,
  className = "",
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`flex flex-col gap-4 text-body ${className}`}>
      <h2 className="font-bold">{title}</h2>
      {children}
    </section>
  );
}

/** A gold sub-heading with its paragraph 8px below. */
export function Subsection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 text-body">
      <h3 className="font-bold text-secondary">{title}</h3>
      {children}
    </div>
  );
}

export type Attribute = { label: string; value: string };

/** Title with tags, one-line summary, and the Timeline/Role/Skills/Tools row between two rules. */
export function ProjectIntro({
  title,
  tags,
  summary,
  attributes,
}: {
  title: string;
  tags: string[];
  summary: string;
  attributes: Attribute[];
}) {
  return (
    <>
      <header className="flex flex-col gap-2.5 text-black">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h1 className="text-heading font-black">{title}</h1>
          <div className="flex items-center gap-3">
            {tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        </div>
        <p className="text-body">{summary}</p>
      </header>

      <div className="flex flex-col gap-2.5">
        <Image src={rule} alt="" className="h-px w-full" />
        <dl className="grid grid-cols-2 gap-x-8 gap-y-6 text-body text-black lg:flex lg:justify-between">
          {attributes.map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-2.5">
              <dt>{label}</dt>
              <dd className="max-w-[300px] font-bold">{value}</dd>
            </div>
          ))}
        </dl>
        <Image src={rule} alt="" className="h-px w-full" />
      </div>
    </>
  );
}

/** Row of four bracketed cards summarizing what I did on the project. */
export function GlanceCards({ cards }: { cards: { title: string; text: string }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map(({ title, text }) => (
        <div
          key={title}
          className="relative flex flex-col gap-4 bg-card px-8 py-4 text-body text-black drop-shadow-[0_4px_3.55px_#00000040]"
        >
          <h3 className="font-bold whitespace-pre">{title}</h3>
          <p>{text}</p>
          <CornerBrackets />
        </div>
      ))}
    </div>
  );
}

/** The gold problem-statement banner. */
export function Callout({ children }: { children: React.ReactNode }) {
  return <p className="rounded-2xl bg-secondary p-8 text-heading font-black text-white">{children}</p>;
}

/** "What I Learned" with an optional prototype link. */
export function Learned({ children, prototype }: { children: React.ReactNode; prototype?: string }) {
  return (
    <Section title="What I Learned">
      <div>
        <p>{children}</p>
        {prototype && (
          <a href={prototype} target="_blank" rel="noopener noreferrer" className="mt-[1lh] block w-fit underline">
            Link to Final Prototype
          </a>
        )}
      </div>
    </Section>
  );
}
