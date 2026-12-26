import { Geist, Geist_Mono } from "next/font/google";
import SnowfallClient from "@/components/SnowfallClient";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Christmas2026Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      className={`${geistSans.variable} ${geistMono.variable} bg-[url('/img.jpg')] bg-cover bg-center bg-no-repeat min-h-screen`}
    >
      {children}
      <SnowfallClient />
    </div>
  );
}
