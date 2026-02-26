"use client";

import type { ReactNode } from "react";

import { PreferencesProvider } from "@/lib/preferences-store";
import { ToastProvider } from "@/components/ui/toast";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <PreferencesProvider>{children}</PreferencesProvider>
    </ToastProvider>
  );
}
