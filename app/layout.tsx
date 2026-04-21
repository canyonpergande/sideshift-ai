import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@/app/globals.css";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: "SideShift AI Campaign Launcher",
  description: "Frontend prototype for first-campaign planning and creator brief generation"
};

export default function RootLayout({
  children
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-[var(--font-manrope)] antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
