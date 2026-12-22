import Image from "next/image";

import iphoneFrame from "@/public/images/iphone-frame.png";

/**
 * The iPhone 16 frame PNG, filling its (relatively positioned) parent. The PNG has
 * transparent padding, which Figma crops away with these offsets.
 */
export default function IPhoneFrame({ sizes }: { sizes: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <Image
        src={iphoneFrame}
        alt=""
        sizes={sizes}
        className="absolute top-[-0.62%] left-[-1.18%] h-[101.36%] w-[103.08%] max-w-none"
      />
    </div>
  );
}
