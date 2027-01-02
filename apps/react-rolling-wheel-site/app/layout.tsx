import type { Metadata, Viewport } from "next";
import { MarkGithubIcon } from "@primer/octicons-react";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { GeistSerif } from "geist/font/serif/variable";
import { SteeringWheel } from "lucide-react";
import Link from "next/link";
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
    { color: "#101113", media: "screen" },
    { color: "white", media: "print" },
  ],
  width: "device-width",
};

const repo = "https://github.com/plmrry/react-rolling-wheel";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html
      className={`bg-background ${GeistSans.variable} ${GeistMono.variable} ${GeistSerif.variable}`}
      lang="en"
    >
      <body className="m-auto w-[min(100%-2.5rem,56rem)] font-sans text-foreground">
        <header className="flex h-[clamp(60px,9vw,100px)] items-center justify-between border-be border-line">
          <hgroup className="flex items-center gap-2 font-serif text-[clamp(14px,5vw,24px)] tracking-tight text-nowrap break-keep whitespace-nowrap">
            <SteeringWheel className="hidden text-primary sm:inline-block" />
            <h1>React Rolling Wheel</h1>
          </hgroup>
          <Link href={repo}>
            <MarkGithubIcon
              className="cursor-pointer text-foreground-muted hover:text-primary"
              size={24}
            />
          </Link>
        </header>
        {children}
        <footer className="flex items-center justify-end py-6 text-foreground-muted">
          <Link href={repo}>
            <MarkGithubIcon
              className="cursor-pointer text-foreground-muted hover:text-primary"
              size={24}
            />
          </Link>
        </footer>
      </body>
    </html>
  );
}
