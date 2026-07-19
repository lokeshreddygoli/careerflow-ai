import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AiResumeMatch } from "@/components/ai/ai-resume-match";

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    message: vi.fn(),
    error: vi.fn(),
  },
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => "/ai-match",
  useSearchParams: () => new URLSearchParams(),
}));

describe("AiResumeMatch", () => {
  it("renders upload and demo actions", () => {
    render(<AiResumeMatch />);
    expect(screen.getByText(/AI Resume Match/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /use demo resume/i })).toBeInTheDocument();
  });

  it("analyzes demo resume and shows match breakdown", async () => {
    const user = userEvent.setup();
    render(<AiResumeMatch />);
    await user.click(screen.getByRole("button", { name: /use demo resume/i }));
    await waitFor(
      () => {
        expect(screen.getByText(/Match breakdown/i)).toBeInTheDocument();
      },
      { timeout: 4000 }
    );
    expect(screen.getByText(/AI recommendation/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /^Matched skills$/i })).toBeInTheDocument();
    expect(screen.getByText(/Resume score/i)).toBeInTheDocument();
    expect(screen.getByText(/^Compatibility$/i)).toBeInTheDocument();
  });
});
