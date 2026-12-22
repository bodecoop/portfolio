"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { externalLinkProps } from "@/app/data/site";
import underline from "@/public/images/about/nav-underline.svg";

/** Header nav link; the link to the current page gets a thin underline. */
export default function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const active = usePathname() === href;
  const external = externalLinkProps(href);
  const className = "flex flex-col text-body text-black transition-colors hover:text-primary";

  if (external) {
    return (
      <a href={href} {...external} className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={className}>
      {children}
      {active && <Image src={underline} alt="" className="h-px w-full" />}
    </Link>
  );
}
