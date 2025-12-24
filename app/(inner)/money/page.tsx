// app/(inner)/money/page.tsx
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Roboto } from "next/font/google";

const secondaryFont = Roboto({ subsets: ["latin"], weight: "400" });

export default function MoneyPage() {
  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#2e5e2e]/20 to-transparent">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        <h2 className="text-4xl font-bold text-[#d42020] mb-6">💸 Oops!</h2>
        <p className={`${secondaryFont.className} text-lg text-white/90`}>
          Feeling a little greedy today? 😏
        </p>
        <p className={`${secondaryFont.className} mt-4 text-white/80`}>
          The best gifts aren’t in your wallet… they’re in your heart. ❤️
        </p>
        <p className={`${secondaryFont.className} mt-2 text-white/70 text-sm`}>
          May the new year teach you the joy of giving more than taking.
        </p>

        <Link
          href="/"
          className="mt-8 inline-block px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-full hover:bg-white/30 transition"
        >
          ← Back to Joy
        </Link>
      </motion.div>
    </div>
  );
}
