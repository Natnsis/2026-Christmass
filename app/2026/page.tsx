"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import BlurryCard from "@/components/SimCards";
import { Mountains_of_Christmas, Roboto } from "next/font/google";

const christmasFont = Mountains_of_Christmas({
  subsets: ["latin"],
  weight: "400",
});

const secondaryFont = Roboto({
  subsets: ["latin"],
  weight: "400",
});

export default function HomePage() {
  return (
    <main className="h-screen w-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-red-900/10 via-transparent to-green-900/10 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className={`${christmasFont.className} text-[#8b181d] text-center`}
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold drop-shadow-[0_2px_4px_rgba(255,255,255,0.6)]">
          Merry Christmas!
        </h1>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className={`${secondaryFont.className} text-[#2e5e2e] text-center max-w-2xl mt-5 sm:mt-6 px-2 sm:px-4 text-base sm:text-lg md:text-xl leading-relaxed`}
      >
        May your days be full of joy, laughter, and little surprises… and may
        the coming year fill you with determination, passion, and discipline to
        chase every goal you dream of!
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-8 sm:mt-10"
      >
        <Link
          href="/2026/mystery"
          className="group px-6 sm:px-8 py-3 sm:py-4 bg-[#8b181d] text-white font-bold rounded-full shadow-lg hover:bg-[#6a1215] transition-all duration-300 hover:shadow-xl hover:scale-105 relative overflow-hidden text-base sm:text-lg"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            Mystery Gift 🎁
          </span>
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
        </Link>

        {/* -or- separator for both mobile (stacked) and desktop (row) */}
        <div className="flex items-center justify-center text-sm sm:text-base font-bold text-[#2e5e2e] select-none pointer-events-none">
          -or-
        </div>

        <Link
          href="/2026/money"
          className="group px-6 sm:px-8 py-3 sm:py-4 bg-[#2e5e2e] text-white font-bold rounded-full shadow-lg hover:bg-[#224822] transition-all duration-300 hover:shadow-xl hover:scale-105 relative overflow-hidden text-base sm:text-lg"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            Money 💰
          </span>
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
        </Link>
      </motion.div>

      {/* Blurry Card - SIM Giveaway */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="mt-8 sm:mt-12 w-full max-w-md"
      >
        <BlurryCard />
      </motion.div>
    </main>
  );
}
