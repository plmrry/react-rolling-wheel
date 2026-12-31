import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { GeistSerif } from "geist/font/serif/variable";
import "./globals.css";

export const metadata: Metadata = {
  description:
    "A React component that shows numbers on real 3D wheels, with CSS handling the geometry and animation.",
  title: "React Rolling Wheel",
};

export const viewport: Viewport = {
  colorScheme: "dark",
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { color: "#101113", media: "(prefers-color-scheme: dark)" },
    { color: "white", media: "print" },
    { color: "#101113", media: "(prefers-color-scheme: light)" },
  ],
  width: "device-width",
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html
      className={`bg-background ${GeistSans.variable} ${GeistMono.variable} ${GeistSerif.variable}`}
      lang="en"
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
