// app/(inner)/money/page.tsx
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Roboto } from "next/font/google";

const secondaryFont = Roboto({ subsets: ["latin"], weight: "400" });

export default function MoneyPage() {
  return (
    <div className="relative h-screen w-screen flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* White content card — subtle and cozy */}
        <div className="bg-white/85 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-xl border border-white/40">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#8b181d] mb-5 text-center">
            💸 Oops!
          </h2>

          <p className={`${secondaryFont.className} text-lg sm:text-xl text-[#2e5e2e] mb-4 text-center`}>
            Feeling a little greedy today? 😏
          </p>
          <p className={`${secondaryFont.className} mt-3 text-[#2e5e2e] opacity-90 text-center`}>
            The best gifts aren’t in your wallet… they’re in your heart. ❤️
          </p>
          <p className={`${secondaryFont.className} mt-2 text-[#2e5e2e] text-sm sm:text-base opacity-80 text-center`}>
            May the new year teach you the joy of giving more than taking.
          </p>

          <div className="mt-7 flex justify-center">
            <Link
              href="/"
              className="px-6 py-3 bg-[#8b181d] text-white font-medium rounded-full shadow hover:bg-[#6a1215] transition-all duration-300 text-base min-w-[140px] text-center"
            >
              ← Back to Joy
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
