import Link from "next/link";
import Image from "next/image";
import logo from "@/public/images/Personal Logo Light.png"

import { links } from "@/app/data/site";

import NavLink from "./NavLink";

const nav = [
  { label: "About", href: links.about },
  { label: "LinkedIn", href: links.linkedin },
  { label: "Email", href: links.email },
  { label: "Resume", href: links.resume },
];

export default function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 px-6 py-4 sm:px-10">
      <Link href="/" className="flex items-center gap-2 font-title text-logo text-black">
        <Image src={logo} alt="" className="size-6" preload />
        Bode Cooper
      </Link>
      <nav className="flex items-center gap-4">
        {nav.map(({ label, href }) => (
          <NavLink key={label} href={href}>
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
