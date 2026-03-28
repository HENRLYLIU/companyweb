"use client";

import { useState } from "react";
import Image from "next/image";

interface Props {
  name: string;
  spec: string;
}

const THUMB_COUNT = 3;

export default function ImageGallery({ name, spec }: Props) {
  const [active, setActive] = useState(0);

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div className="relative h-72 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden">
        <Image
          src="/products/placeholder.svg"
          alt={`${name} 视图${active + 1}`}
          fill
          className="object-contain p-6"
          unoptimized
        />
        <div className="absolute inset-0 flex items-end p-4 bg-gradient-to-t from-black/10 to-transparent">
          <span className="text-xs text-gray-500 bg-white/80 px-2 py-1 rounded">{spec}</span>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2">
        {Array.from({ length: THUMB_COUNT }).map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
              active === i ? "border-[#D42B2B]" : "border-gray-200 hover:border-gray-400"
            }`}
          >
            <Image
              src="/products/placeholder.svg"
              alt={`${name} 缩略图${i + 1}`}
              fill
              className="object-contain p-2"
              unoptimized
            />
          </button>
        ))}
      </div>
    </div>
  );
}
