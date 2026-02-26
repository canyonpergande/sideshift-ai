"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from "react";

import { defaultPreferences } from "@/lib/data";
import type { NotificationPreferences } from "@/lib/types";

const STORAGE_KEY = "sideshift-notification-preferences";

interface PreferencesContextValue {
  preferences: NotificationPreferences;
  setPreferences: (next: NotificationPreferences) => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferencesState] =
    useState<NotificationPreferences>(defaultPreferences);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as NotificationPreferences;
        setPreferencesState(parsed);
      }
    } catch {
      setPreferencesState(defaultPreferences);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  }, [isHydrated, preferences]);

  const setPreferences = useCallback((next: NotificationPreferences) => {
    setPreferencesState(next);
  }, []);

  const value = useMemo(
    () => ({
      preferences,
      setPreferences
    }),
    [preferences, setPreferences]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const context = useContext(PreferencesContext);

  if (!context) {
    throw new Error("usePreferences must be used inside PreferencesProvider");
  }

  return context;
}
