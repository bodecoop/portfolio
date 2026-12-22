import type { StaticImageData } from "next/image";

import kria1 from "@/public/images/kria-1.png";
import kria2 from "@/public/images/kria-2.png";
import kria3 from "@/public/images/kria-3.png";
import secondWind1 from "@/public/images/second-wind-1.png";
import secondWind2 from "@/public/images/second-wind-2.png";
import secondWind3 from "@/public/images/second-wind-3.png";

/** Pixel geometry inside the 580×338 preview window, taken from Figma. */
export type Phone = {
  screen: StaticImageData;
  /** Horizontal offset of the phone's center from the window's center. */
  frameX: number;
  frameTop: number;
  frameWidth: number;
  frameHeight: number;
  screenX: number;
  screenTop: number;
  screenWidth: number;
  screenHeight: number;
  /** Optional crop of the screenshot inside its rounded screen (Figma image fill). */
  screenCrop?: { left: string; top: string; width: string; height: string };
};

export type Project = {
  slug: string;
  title: string;
  tags: string[];
  description: string;
  /** Preview window tint (30% alpha). */
  tint: string;
  /** Three phone mockups for mobile projects. Omit for a plain tinted preview. */
  phones?: [Phone, Phone, Phone];
};

const HEIGHT_OFFSET = 20
const small = { frameWidth: 124, frameHeight: 254, screenWidth: 112.808, screenHeight: 246 };
const large = { frameWidth: 152, frameHeight: 311.355, screenWidth: 138.281, screenHeight: 301.548 };

export const projects: Project[] = [
  {
    slug: "kria",
    title: "Kria",
    tags: ["Product Design", "2026"],
    description: "A social trip planner for sharing real adventures, and what they actually cost.",
    tint: "#ff154e4d",
    phones: [
      { screen: kria3, ...small, frameX: -162, frameTop: 127 + HEIGHT_OFFSET, screenX: -161.6, screenTop: 131 + HEIGHT_OFFSET },
      { screen: kria2, ...large, frameX: 0, frameTop: 55 + HEIGHT_OFFSET, screenX: -0.73, screenTop: 59.9 + HEIGHT_OFFSET },
      { screen: kria1, ...small, frameX: 162, frameTop: 131 + HEIGHT_OFFSET, screenX: 162.4, screenTop: 135 + HEIGHT_OFFSET },
    ],
  },
  {
    slug: "second-wind",
    title: "Second Wind",
    tags: ["Product Design", "2026"],
    description: "A study companion that turns lecture notes into scheduled review sessions.",
    tint: "#1082be4d",
    phones: [
      { screen: secondWind3, ...small, frameX: -162, frameTop: 131 + HEIGHT_OFFSET, screenX: -161.6, screenTop: 135 + HEIGHT_OFFSET },
      {
        screen: secondWind2,
        ...large,
        frameX: 0,
        frameTop: 61 + HEIGHT_OFFSET,
        screenX: 0.14,
        screenTop: 66 + HEIGHT_OFFSET,
        screenCrop: { left: "-0.36%", top: "-1.83%", width: "100%", height: "101%" },
      },
      { screen: secondWind1, ...small, frameX: 162, frameTop: 135 + HEIGHT_OFFSET, screenX: 162.4, screenTop: 139 + HEIGHT_OFFSET },
    ],
  },
  {
    slug: "",
    title: "Coming Soon",
    tags: [],
    description: "Working on my next big thing...",
    tint: "#6666664d",
  },
];
