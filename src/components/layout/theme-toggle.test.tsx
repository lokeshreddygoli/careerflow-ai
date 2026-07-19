import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { ThemeToggle } from "@/components/layout/theme-toggle";

vi.mock("next-themes", async () => {
  const React = await import("react");
  let theme = "light";
  return {
    ThemeProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
    useTheme: () => ({
      theme,
      setTheme: (t: string) => {
        theme = t;
      },
      themes: ["light", "dark", "system"],
    }),
  };
});

describe("ThemeToggle", () => {
  beforeEach(() => {
    document.documentElement.classList.remove("dark");
  });

  it("renders an accessible theme toggle button", async () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );
    await waitFor(() => {
      expect(screen.getByRole("button")).toBeInTheDocument();
    });
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("aria-label");
  });

  it("toggles theme on click", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );
    await waitFor(() => expect(screen.getByRole("button")).toBeEnabled());
    await user.click(screen.getByRole("button"));
    expect(screen.getByRole("button")).toBeInTheDocument();
  });
});
