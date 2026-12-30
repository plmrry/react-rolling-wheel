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
  colorScheme: "dark",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#101113",
  width: "device-width",
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html
      className={`bg-background ${barlow.variable} ${barlowCondensed.variable}`}
      lang="en"
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
