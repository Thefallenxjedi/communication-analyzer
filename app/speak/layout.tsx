import type { Metadata } from "next";
import {
  Fraunces,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./speak.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clear Communication: Think Clearly. Speak Simply.",
  description:
    "Four guided lessons for beginners: Make Complex Ideas Simple, Speak with Confidence and Impact, Make Every Minute Valuable, and Build Your Personal Vocabulary System.",
};

export default function SpeakLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      {children}
    </div>
  );
}
