import Image from "next/image";

import type { Phone } from "@/app/data/projects";
import iphoneFrame from "@/public/images/iphone-frame.png";

/** A screenshot sitting under an iPhone frame, positioned inside a preview window. */
export default function PhoneMockup({ phone, alt }: { phone: Phone; alt: string }) {
  const {
    screen, frameX, frameTop, frameWidth, frameHeight,
    screenX, screenTop, screenWidth, screenHeight, screenCrop,
  } = phone;

  return (
    <>
      <div
        className="absolute -translate-x-1/2 overflow-hidden rounded-[14px]"
        style={{
          left: `calc(50% + ${screenX}px)`,
          top: screenTop,
          width: screenWidth,
          height: screenHeight,
        }}
      >
        <Image
          src={screen}
          alt={alt}
          sizes={`${Math.ceil(screenWidth)}px`}
          className={
            screenCrop ? "absolute max-w-none" : "absolute inset-0 size-full object-cover"
          }
          style={screenCrop}
        />
      </div>
      <div
        className="pointer-events-none absolute -translate-x-1/2 overflow-hidden"
        style={{
          left: `calc(50% + ${frameX}px)`,
          top: frameTop,
          width: frameWidth,
          height: frameHeight,
        }}
      >
        {/* The frame PNG has transparent padding; Figma crops it with these offsets. */}
        <Image
          src={iphoneFrame}
          alt=""
          sizes={`${Math.ceil(frameWidth * 1.04)}px`}
          className="absolute top-[-0.62%] left-[-1.18%] h-[101.36%] w-[103.08%] max-w-none"
        />
      </div>
    </>
  );
}
