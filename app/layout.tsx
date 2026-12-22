import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";

import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import HikingTrail from "@/app/components/HikingTrail";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  // Needed for the "opsz" 14 setting in globals.css to have an effect.
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "Bode Cooper",
  description:
    "Computer Science & Entrepreneurship Student at the University of Michigan. Product design and development portfolio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Contour-map background: drawn at Figma's 1440px scale, stretching on wider screens. */}
        {/* The tile is the map followed by its mirror image, so repeating it down long pages has no seams. */}
        {/* isolate: keeps the trail (-z-10) above this background but below the page content. */}
        <div className="relative isolate flex flex-1 flex-col gap-2.5 overflow-clip bg-[url(/images/page-background-tile.svg)] bg-size-[max(100%,1440px)_auto] bg-top bg-repeat-y">
          <HikingTrail />
          <Header />
          <main className="flex flex-1 flex-col gap-2.5">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
