"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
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
  const router = useRouter();

  const handleClick = () => {
    if (pressCount < 2) {
      setPressCount(pressCount + 1);
    } else {
      const randomVideo = YOUTUBE_VIDEOS[Math.floor(Math.random() * YOUTUBE_VIDEOS.length)];
      window.location.href = randomVideo;
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#d42020]/10 to-transparent">
      <motion.div
        initial={{ opacity: 0, rotate: -5 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <h2 className={`${christmasFont.className} text-4xl text-white mb-6`}>
          🎁 Mystery Box!
        </h2>

        <p className={`${secondaryFont.className} text-white/90 mb-8 max-w-md`}>
          Tap the gift {3 - pressCount} more time(s) to reveal your surprise!
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleClick}
          className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-red-500 text-white font-bold rounded-xl shadow-lg text-xl"
        >
          {pressCount === 0 ? "🎁 Open Gift!" : `🎁 Press (${3 - pressCount})`}
        </motion.button>

        <p className={`${secondaryFont.className} text-white/60 mt-6 text-sm`}>
          Don’t worry… it’s not another bill. Probably. 😉
        </p>
      </motion.div>
    </div>
  );
}
