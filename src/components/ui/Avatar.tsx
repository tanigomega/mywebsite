import Image from "next/image";
import { profile } from "@/data/site";

// 丸いアイコン
export default function Avatar({ size, priority }: { size: number; priority?: boolean }) {
  return (
    <span
      className="relative block shrink-0 overflow-hidden rounded-full ring-1 ring-line"
      style={{ width: size, height: size }}
    >
      <Image
        src={profile.icon}
        alt=""
        fill
        sizes={`${size * 2}px`}
        priority={priority}
        className="object-cover"
      />
    </span>
  );
}
