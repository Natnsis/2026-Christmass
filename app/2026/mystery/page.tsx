"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mountains_of_Christmas, Roboto } from "next/font/google";

const christmasFont = Mountains_of_Christmas({ subsets: ["latin"], weight: "400" });
const secondaryFont = Roboto({ subsets: ["latin"], weight: "400" });

const YOUTUBE_VIDEOS = [
  "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "https://www.youtube.com/shorts/f7_ux0b7BZE?si=-dpcQTsNMZSjnSfD",
  "https://www.youtube.com/watch?v=yry8ZqDLhdQ",
  "https://www.youtube.com/watch?v=cIwRQwAS_YY",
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
    <div className="relative h-screen w-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/img.jpg')" }}
      />

      <div className="absolute inset-0 bg-black/30 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full w-full p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0, rotate: -5 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-md w-full"
        >
          <h2
            className={`${christmasFont.className} text-3xl sm:text-4xl md:text-5xl text-[#8b181d] font-bold mb-3`}
            style={{
              textShadow: '0 2px 4px rgba(255,255,255,0.6), 0 0 8px rgba(255,255,255,0.4)',
              WebkitTextStroke: '1px white',
              WebkitTextFillColor: '#8b181d'
            }}
          >
            🎁 Mystery Box!
          </h2>

          <p
            className={`${secondaryFont.className} text-black text-base sm:text-lg md:text-xl mb-6 leading-relaxed px-2`}
            style={{
              textShadow: '0 1px 3px rgba(255,255,255,0.7)'
            }}
          >
            Tap the gift {3 - pressCount} more time(s) to reveal your surprise!
          </p>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleClick}
            className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#8b181d] to-[#2e5e2e] text-white font-bold rounded-xl shadow-lg text-lg sm:text-xl transition-all duration-200"
          >
            {pressCount === 0 ? "🎁 Open Gift!" : `🎁 Press (${3 - pressCount})`}
          </motion.button>

          <p
            className={`${secondaryFont.className} text-[#4a0c0c] mt-5 text-sm sm:text-base opacity-80 bg-white rounded-lg`}
            style={{
              textShadow: '0 1px 2px rgba(255,255,255,0.6)'
            }}
          >
            Don’t worry… it’s not another bill. Probably. 😉
          </p>
        </motion.div>
      </div>
    </div>
  );
}
