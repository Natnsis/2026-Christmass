import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SnowfallClient from "@/components/SnowfallClient"; // ✅ Import client component

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Merry Christmas!",
  description: "A festive holiday greeting with surprises.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[url('/img.jpg')] bg-cover bg-center bg-no-repeat min-h-screen`}
      >
        {children}
        <SnowfallClient /> {/* ✅ Safe to use in Server Component layout */}
      </body>
    </html>
  );
}
