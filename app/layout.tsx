import type { Metadata } from "next";
import { Fredoka, Nunito, Caveat } from "next/font/google";
import { ThemeShell } from "@/components/layout/ThemeShell";
import "./globals.css";
import "@/styled-system/styles.css";

const displayPlayful = Fredoka({
  variable: "--font-display-playful",
  subsets: ["latin"],
  display: "swap",
});

const displayRounded = Nunito({
  variable: "--font-display-rounded",
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700", "800"],
});

const displayHand = Caveat({
  variable: "--font-display-hand",
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700"],
});

const body = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Albert Primary School",
  description:
    "Belonging Together, Growing Together, Succeeding Together — Albert Primary School, Penarth.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${displayPlayful.variable} ${displayRounded.variable} ${displayHand.variable} ${body.variable}`}
    >
      <body>
        <ThemeShell>{children}</ThemeShell>
      </body>
    </html>
  );
}
