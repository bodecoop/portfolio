import Link from "next/link";

import { externalLinkProps, links } from "@/app/data/site";

const columns = [
  {
    heading: "Contact",
    items: [
      { label: "Email", href: links.email },
      { label: "LinkedIn", href: links.linkedin },
    ],
  },
  {
    heading: "Navigation",
    items: [
      { label: "Home", href: "/" },
      { label: "About", href: links.about },
      { label: "Resume", href: links.resume },
    ],
  },
];

export default function Footer() {
  return (
    // data-trail-end: the hiking trail animation finishes at this element's top edge.
    <footer data-trail-end className="flex items-start gap-8 bg-black px-6 py-8 text-body font-bold sm:px-16">
      {columns.map(({ heading, items }) => (
        <div key={heading} className="flex flex-col gap-2">
          <h2 className="text-white">{heading}</h2>
          {items.map(({ label, href }) => {
            const external = externalLinkProps(href);
            return external ? (
              <a key={label} href={href} {...external} className="text-secondary">
                {label}
              </a>
            ) : (
              <Link key={label} href={href} className="text-secondary">
                {label}
              </Link>
            );
          })}
        </div>
      ))}
    </footer>
  );
}
