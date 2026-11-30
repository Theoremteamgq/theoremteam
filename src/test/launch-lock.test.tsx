import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LAUNCH_TIMESTAMP } from "@/lib/launch-clock";
import { identityIntroBootScript } from "@/components/identity-intro";

const clock = vi.hoisted(() => ({ read: vi.fn<() => Promise<number>>() }));
vi.mock("@/lib/launch-clock.functions", () => ({ getLaunchServerTime: clock.read }));
vi.mock("@tanstack/react-start", () => ({ useServerFn: (fn: unknown) => fn }));
vi.mock("@/components/consultation-form", () => ({ ConsultationForm: () => null }));
import { LaunchLock } from "@/components/launch-lock";

beforeEach(() => {
  vi.useFakeTimers();
  localStorage.clear();
  document.documentElement.className = "";
  (window as unknown as { __ttIntro?: number }).__ttIntro = 0;
  Object.defineProperty(Element.prototype, "getAnimations", { configurable: true, value: () => [] });
});
afterEach(() => { cleanup(); vi.useRealTimers(); localStorage.clear(); document.documentElement.className = ""; });

describe("launch sequence", () => {
  it("keeps the website mounted and inaccessible, then automatically reveals the existing intro at launch", async () => {
    localStorage.setItem("theoremTeamNewIdentitySeen", "1");
    clock.read.mockResolvedValue(LAUNCH_TIMESTAMP - 2000);
    render(<LaunchLock serverTime={LAUNCH_TIMESTAMP - 2000}><main>Actual website</main></LaunchLock>);
    await act(async () => {});
    expect(screen.getByText("Actual website").parentElement?.hasAttribute("inert")).toBe(true);
    expect(screen.queryByRole("dialog", { name: "Theorem Team new identity" })).toBeNull();
    await act(async () => { vi.advanceTimersByTime(1999); });
    expect(document.documentElement.classList.contains("tt-launch-on")).toBe(true);
    await act(async () => { vi.advanceTimersByTime(101); });
    await act(async () => { vi.advanceTimersByTime(450); });
    expect(document.documentElement.classList.contains("tt-launch-on")).toBe(false);
    expect(screen.getByRole("dialog", { name: "Theorem Team new identity" })).toBeInTheDocument();
    expect(screen.getByAltText("Previous Theorem Team logo")).toBeInTheDocument();
    await act(async () => { vi.advanceTimersByTime(5600); });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByText("Actual website").parentElement?.hasAttribute("inert")).toBe(false);
    expect(localStorage.getItem("theoremTeamNewIdentitySeen")).toBe("1");
  });
  it("does not show a countdown or repeat the intro to a returning visitor after launch", async () => {
    localStorage.setItem("theoremTeamNewIdentitySeen", "1");
    window.eval(identityIntroBootScript(LAUNCH_TIMESTAMP + 1));
    render(<LaunchLock serverTime={LAUNCH_TIMESTAMP + 1}><main>Actual website</main></LaunchLock>);
    await act(async () => {});
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByText("Actual website").parentElement?.hasAttribute("inert")).toBe(false);
  });
  it("retains the normal first-visit identity intro after launch without a countdown", () => {
    window.eval(identityIntroBootScript(LAUNCH_TIMESTAMP));
    render(<LaunchLock serverTime={LAUNCH_TIMESTAMP}><main>Actual website</main></LaunchLock>);
    expect(screen.queryByRole("timer")).toBeNull();
    expect(screen.getByRole("dialog", { name: "Theorem Team new identity" })).toBeInTheDocument();
  });
  it("keeps the lock when the time service is unavailable instead of trusting the device clock", async () => {
    clock.read.mockRejectedValue(new Error("offline"));
    render(<LaunchLock serverTime={LAUNCH_TIMESTAMP - 1000}><main>Actual website</main></LaunchLock>);
    await act(async () => {});
    await act(async () => { vi.advanceTimersByTime(10000); });
    expect(document.documentElement.classList.contains("tt-launch-on")).toBe(true);
    expect(screen.queryByRole("dialog", { name: "Theorem Team new identity" })).toBeNull();
  });
});