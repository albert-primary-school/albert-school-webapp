import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Nunito, Caveat } from "next/font/google";
import "./globals.css";
import "@/styled-system/styles.css";

const displayHand = Caveat({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700"],
});

const body = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Albert Primary School",
  description:
    "Belonging Together, Growing Together, Succeeding Together — Albert Primary School, Penarth.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${displayHand.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
