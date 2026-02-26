import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import type { ReactNode } from "react";

import "@/app/globals.css";
import { Providers } from "@/components/providers";
import { cn } from "@/lib/utils";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope"
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora"
});

export const metadata: Metadata = {
  title: "SideShift Campaign Notifications Prototype",
  description: "Frontend-only demo for campaign-level email notification preferences"
};

export default function RootLayout({
  children
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={cn(
          manrope.variable,
          sora.variable,
          "font-[var(--font-manrope)] antialiased"
        )}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
