"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mountains_of_Christmas, Roboto } from "next/font/google";

const christmasFont = Mountains_of_Christmas({ subsets: ["latin"], weight: "400" });
const secondaryFont = Roboto({ subsets: ["latin"], weight: "400" });

const YOUTUBE_VIDEOS = [
  "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "https://www.youtube.com/watch?v=DLzxrzFCyOs",
  "https://www.youtube.com/watch?v=oHg5SJYRHA0",
  "https://www.youtube.com/watch?v=j5a0jTc9S10",
];

export default function MysteryPage() {
  const [pressCount, setPressCount] = useState(0);

  const handleClick = () => {
    if (pressCount < 2) {
      setPressCount(pressCount + 1);
    } else {
      const randomVideo = YOUTUBE_VIDEOS[Math.floor(Math.random() * YOUTUBE_VIDEOS.length)];
      window.location.href = randomVideo;
    }
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-white/30">
      {/* Optional: subtle tinted overlay for better contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-900/10 via-transparent to-green-900/10 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full w-full p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-md w-full"
        >
          {/* Festive heading in deep red */}
          <h2
            className={`${christmasFont.className} text-3xl sm:text-4xl md:text-5xl text-[#8b181d] font-bold mb-3`}
            style={{ textShadow: '0 2px 4px rgba(255,255,255,0.6)' }}
          >
            🎁 Mystery Box!
          </h2>

          {/* Body text in dark green for readability */}
          <p
            className={`${secondaryFont.className} text-[#2e5e2e] text-base sm:text-lg md:text-xl mb-6 leading-relaxed px-2`}
          >
            Tap the gift {3 - pressCount} more time(s) to reveal your surprise!
          </p>

          {/* Button with red/green gradient */}
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleClick}
            className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#8b181d] to-[#2e5e2e] text-white font-bold rounded-xl shadow-lg text-lg sm:text-xl transition-all duration-200"
          >
            {pressCount === 0 ? "🎁 Open Gift!" : `🎁 Press (${3 - pressCount})`}
          </motion.button>

          <p
            className={`${secondaryFont.className} text-[#5a0f0f] mt-5 text-sm sm:text-base opacity-80`}
          >
            Don’t worry… it’s not another bill. Probably. 😉
          </p>
        </motion.div>
      </div>
    </div>
  );
}
