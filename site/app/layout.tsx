import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "react-rolling-wheel/styles.css";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  variable: "--font-text",
  weight: ["400", "600"],
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600"],
});

export const metadata: Metadata = {
  description:
    "A React component that shows numbers on real 3D wheels, with CSS handling the geometry and animation.",
  title: "React Rolling Wheel",
};

export const viewport: Viewport = {
  themeColor: [
    { color: "#ffc61a", media: "(prefers-color-scheme: light)" },
    { color: "#171614", media: "(prefers-color-scheme: dark)" },
  ],
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html
      className={`${barlow.variable} ${barlowCondensed.variable}`}
      lang="en"
    >
      <body>{children}</body>
    </html>
  );
}
