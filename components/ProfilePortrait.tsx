"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProfilePortrait() {
  const [showPrevious, setShowPrevious] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        <div aria-hidden="true" className="absolute -top-4 -left-4 w-full h-full bg-yellow-400 rounded-2xl" />
        <div className="relative w-72 h-80 sm:w-80 sm:h-96 bg-gray-100 rounded-2xl overflow-hidden border border-gray-200">
          <Image
            src={showPrevious ? "/Profile%20photo/IMG_5144.PNG" : "/Profile%20photo/portrait.webp"}
            alt={showPrevious ? "Previous portrait of Derek Blidy" : "Derek Blidy"}
            fill
            className="object-cover"
            sizes="(min-width: 640px) 320px, 288px"
            priority={!showPrevious}
          />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setShowPrevious((previous) => !previous)}
        className="rounded-full px-3 py-1.5 text-sm font-medium text-gray-600 transition-colors hover:bg-yellow-100 hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-500"
      >
        {showPrevious ? "Show current photo" : "Show previous photo"}
      </button>
    </div>
  );
}
