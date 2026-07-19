import { describe, expect, it, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useSavedJobs } from "@/hooks/use-local-storage";
import { STORAGE_KEYS } from "@/lib/constants";

describe("useSavedJobs", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("hydrates empty list by default", async () => {
    const { result } = renderHook(() => useSavedJobs());
    await act(async () => {
      await Promise.resolve();
    });
    expect(result.current.savedIds).toEqual([]);
    expect(result.current.hydrated).toBe(true);
  });

  it("toggles save and persists to localStorage", async () => {
    const { result } = renderHook(() => useSavedJobs());
    await act(async () => {
      await Promise.resolve();
    });

    act(() => {
      result.current.toggleSave("job-001");
    });
    expect(result.current.isSaved("job-001")).toBe(true);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEYS.savedJobs)!)).toContain("job-001");

    act(() => {
      result.current.toggleSave("job-001");
    });
    expect(result.current.isSaved("job-001")).toBe(false);
  });
});
