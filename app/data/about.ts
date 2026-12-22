import type { StaticImageData } from "next/image";

import backpacking from "@/public/images/about/backpacking.jpg";
import climbing from "@/public/images/about/climbing.jpg";
import photosVideo from "@/public/images/about/photos-video.jpg";
import running from "@/public/images/about/running.png";
import zion from "@/public/images/about/zion.jpg";

/** A map pin dropped on a photo; x/y are percentages of the photo's box (its top-left corner). */
export type Pin = { label: string; x: number; y: number };

export type Photo = {
  src: StaticImageData;
  alt: string;
  /** CSS aspect-ratio of the frame; the image is cropped to fill it. */
  aspect: string;
  /** CSS object-position for that crop. */
  position?: string;
  pin: Pin;
};

export type Hobby = {
  title: string;
  photo: Photo;
  /** Paragraph text; a link, if any, is appended after `before`. */
  before: string;
  link?: { label: string; href: string };
  after?: string;
};

export const intro = {
  heading:
    "Hi, I'm Bode Cooper! I'm a Computer Science student at the University of Michigan, also taking a minor in Entrepreneurship",
  paragraphs: [
    "Growing up, I looked for ways to express myself creatively, and I kept coming back to the kinds of imaginative work that actually do something, making videos, creating games and writing code. And that's still how I see software. It's a perfect creative outlet, but one with a purpose.",
    "When I build something, I'm thinking about the people who will use it and how it might make a positive impact on their lives. I build for community, and that's what keeps me excited about engineering.",
    "I believe that making products with compassion, collaboration, and curiosity contributes towards making something meaningful to everyday people.",
  ],
  photo: {
    src: zion,
    alt: "Bode standing between the red sandstone walls of a slot canyon",
    aspect: "4096 / 2731",
    pin: { label: "Zion, Utah", x: 75.3, y: 61.1 }, // TODO: confirm location
  } satisfies Photo,
};

/** Two columns of cards, top to bottom, as laid out in Figma. */
export const hobbyColumns: Hobby[][] = [
  [
    {
      title: "Photos & Video",
      photo: {
        src: photosVideo,
        alt: "A backpacker sitting on a rock looking out at a snow-capped mountain under storm clouds",
        aspect: "4096 / 2731",
        pin: { label: "Banff, Canada", x: 54.7, y: 33.4 }, // TODO: confirm location
      },
      before: "I love taking photos and videos, especially when I’m out backpacking",
    },
    {
      title: "Backpacking",
      photo: {
        src: backpacking,
        alt: "A hand holding a trail map at a campsite, with an elk grazing in the forest behind",
        aspect: "592 / 643",
        position: "50% 100%",
        pin: { label: "Banff, Canada", x: 64.5, y: 69.9 },
      },
      before:
        "Of course the inspiration for my portfolio’s theme. I try to hike or backpack anywhere I go. My favorite spot which is pictured here is in Banff, Canada",
    },
  ],
  [
    {
      title: "Running",
      photo: {
        src: running,
        alt: "Bode racing on an indoor track",
        aspect: "4096 / 2731",
        pin: { label: "State College, PA", x: 77.2, y: 82.8 }, // TODO: confirm location
      },
      before:
        "I’m a huge runner. I run cross country and track for the University of Michigan run club. I’m also the mid-distance training chair. Check out my ",
      link: { label: "Strava", href: "https://www.strava.com/athletes/53855966" },
      after: "!",
    },
    {
      title: "Climbing",
      photo: {
        src: climbing,
        alt: "Night climbing up a rock face lit by a headlamp, with a belayer below",
        aspect: "481 / 524",
        position: "50% 63%",
        pin: { label: "Cape Town, South Africa", x: 60.3, y: 50 },
      },
      before:
        "I really enjoy rock climbing. I mostly boulder indoor but here I was night climbing in South Africa",
    },
  ],
];
