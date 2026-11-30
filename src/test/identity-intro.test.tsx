import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { IdentityIntro, IDENTITY_INTRO_KEY, identityIntroBootScript } from "@/components/identity-intro";

beforeEach(() => {
  vi.useFakeTimers();
  localStorage.clear();
  document.documentElement.className = "";
  (window as unknown as { __ttIntro?: number }).__ttIntro = 0;
  Object.defineProperty(Element.prototype, "getAnimations", { configurable: true, value: () => [] });
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  localStorage.clear();
  document.documentElement.className = "";
});

describe("post-launch identity intro", () => {
  it("never activates the launch lock, even with a pre-launch device clock", () => {
    vi.setSystemTime(new Date("2026-11-30T22:00:00Z"));
    window.eval(identityIntroBootScript());
    expect(document.documentElement.classList.contains("tt-launch-on")).toBe(false);
    expect(document.documentElement.classList.contains("tt-intro-on")).toBe(true);
  });

  it("retains the first-visit intro for 5 to 6 seconds", () => {
    window.eval(identityIntroBootScript());
    render(<IdentityIntro />);
    act(() => vi.advanceTimersByTime(5000));
    expect(localStorage.getItem(IDENTITY_INTRO_KEY)).toBeNull();
    act(() => vi.advanceTimersByTime(600));
    expect(localStorage.getItem(IDENTITY_INTRO_KEY)).toBe("1");
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("does not repeat the intro for returning visitors", () => {
    localStorage.setItem(IDENTITY_INTRO_KEY, "1");
    window.eval(identityIntroBootScript());
    render(<IdentityIntro />);
    expect(document.documentElement.classList.contains("tt-intro-on")).toBe(false);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});