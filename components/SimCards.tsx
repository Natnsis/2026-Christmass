"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Mountains_of_Christmas } from "next/font/google";

const christmasFont = Mountains_of_Christmas({ subsets: ["latin"], weight: "400" });

const simGifts = [
  {
    sim: "0721906729594?",
    value: 15,
    color: "text-green-300",
    range: { min: 0, max: 7 }
  },
  {
    sim: "4160637490243?",
    value: 10,
    color: "text-blue-300",
    range: { min: 7, max: 9 }
  },
  {
    sim: "3618229260793?",
    value: 25,
    color: "text-red-400",
    range: { min: 0, max: 8 }
  },
  {
    sim: "7141290715055?",
    value: 50,
    color: "text-red-400",
    range: { min: 0, max: 9 }
  },
];

export default function BlurryCard() {
  const [selectedGift, setSelectedGift] = useState<{
    sim: string;
    value: number;
    color: string;
    range: { min: number; max: number };
  } | null>(null);

  useEffect(() => {
    const gift = simGifts[Math.floor(Math.random() * simGifts.length)];
    setSelectedGift(gift);
  }, []);

  return (
    <Card className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-6 shadow-xl max-w-md w-full">
      <CardContent className="text-center">
        <h2 className={`${christmasFont.className} text-2xl text-white mb-4`}>
          🎄 Your Christmas SIM Gift!
        </h2>

        {selectedGift ? (
          <>
            <p className="text-white/90 mb-2">SIM Credit Code:</p>
            <p className="text-yellow-300 text-lg font-mono tracking-wider mb-4">
              {selectedGift.sim}
            </p>

            <div className="mt-2 p-3 bg-white/5 rounded-lg border border-dashed border-white/20">
              <p className="text-white/80 text-sm">Prepaid Value:</p>
              <p className={`${selectedGift.color} text-2xl font-bold`}>
                {selectedGift.value} Birr
              </p>
            </div>

            {/* Dynamic range hint */}
            <p className="text-white/70 text-sm mt-3">
              The last digit is between{" "}
              <span className="text-red-300 font-bold">
                {selectedGift.range.min}–{selectedGift.range.max}
              </span>{" "}
              🤫
            </p>
          </>
        ) : (
          // Loading state (hydration-safe)
          <div className="space-y-3">
            <p className="text-yellow-300 text-lg font-mono tracking-wider animate-pulse">
              923••••••••?
            </p>
            <div className="p-3 bg-white/5 rounded-lg animate-pulse">
              <p className="text-white/60">•• Birr</p>
            </div>
            <p className="text-white/70 text-sm animate-pulse">
              Last digit: •–•
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
