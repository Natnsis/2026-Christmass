"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Roboto } from "next/font/google";

const secondaryFont = Roboto({ subsets: ["latin"], weight: "400" });

export default function MoneyPage() {
  return (
    <div className="relative h-screen w-screen flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-red-900/10 via-transparent to-green-900/10 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center max-w-md w-full px-2"
      >
        {/* Use deep Christmas red for heading */}
        <h2 className="text-3xl sm:text-4xl font-bold text-[#8b181d] mb-5">
          💸 Oops!
        </h2>

        {/* Body text in dark forest green — readable on light backgrounds */}
        <p className={`${secondaryFont.className} text-lg sm:text-xl text-[#2e5e2e] mb-4`}>
          Feeling a little greedy today? 😏
        </p>
        <p className={`${secondaryFont.className} mt-3 text-[#2e5e2e] opacity-90`}>
          The best gifts aren’t in your wallet… they’re in your heart. ❤️
        </p>
        <p className={`${secondaryFont.className} mt-2 text-[#2e5e2e] text-sm sm:text-base opacity-80`}>
          May the new year teach you the joy of giving more than taking.
        </p>

        {/* Button: red outline with green hover or consistent red */}
        <Link
          href="/"
          className="mt-7 inline-block px-6 py-3 bg-[#8b181d] text-white font-medium rounded-full shadow hover:bg-[#6a1215] transition-all duration-300 text-base"
        >
          ← Back to Joy
        </Link>
      </motion.div>
    </div>
  );
}
