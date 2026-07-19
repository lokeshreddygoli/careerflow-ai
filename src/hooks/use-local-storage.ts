"use client";

import { useEffect, useState, useCallback } from "react";
import { STORAGE_KEYS } from "@/lib/constants";

function readStorage(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function writeStorage(key: string, value: string[]) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function useSavedJobs() {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setSavedIds(readStorage(STORAGE_KEYS.savedJobs));
    setHydrated(true);
  }, []);

  const toggleSave = useCallback((jobId: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(jobId)
        ? prev.filter((id) => id !== jobId)
        : [...prev, jobId];
      writeStorage(STORAGE_KEYS.savedJobs, next);
      return next;
    });
  }, []);

  const isSaved = useCallback(
    (jobId: string) => savedIds.includes(jobId),
    [savedIds]
  );

  const remove = useCallback((jobId: string) => {
    setSavedIds((prev) => {
      const next = prev.filter((id) => id !== jobId);
      writeStorage(STORAGE_KEYS.savedJobs, next);
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    setSavedIds([]);
    writeStorage(STORAGE_KEYS.savedJobs, []);
  }, []);

  return { savedIds, toggleSave, isSaved, remove, clear, hydrated };
}

export function useRecentlyViewed(limit = 8) {
  const [ids, setIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setIds(readStorage(STORAGE_KEYS.recentlyViewed));
    setHydrated(true);
  }, []);

  const addView = useCallback(
    (jobId: string) => {
      setIds((prev) => {
        const next = [jobId, ...prev.filter((id) => id !== jobId)].slice(0, limit);
        writeStorage(STORAGE_KEYS.recentlyViewed, next);
        return next;
      });
    },
    [limit]
  );

  return { ids, addView, hydrated };
}

export function useCompareJobs(limit = 3) {
  const [ids, setIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setIds(readStorage(STORAGE_KEYS.compareJobs));
    setHydrated(true);
  }, []);

  const toggleCompare = useCallback(
    (jobId: string) => {
      setIds((prev) => {
        let next: string[];
        if (prev.includes(jobId)) {
          next = prev.filter((id) => id !== jobId);
        } else if (prev.length >= limit) {
          next = [...prev.slice(1), jobId];
        } else {
          next = [...prev, jobId];
        }
        writeStorage(STORAGE_KEYS.compareJobs, next);
        return next;
      });
    },
    [limit]
  );

  const isComparing = useCallback(
    (jobId: string) => ids.includes(jobId),
    [ids]
  );

  const clear = useCallback(() => {
    setIds([]);
    writeStorage(STORAGE_KEYS.compareJobs, []);
  }, []);

  return { ids, toggleCompare, isComparing, clear, hydrated };
}

export function useScrollDirection() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > lastY && y > 80);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return { hidden, scrolled };
}

export function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
