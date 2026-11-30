import { describe, expect, it } from "vitest";
import { anchoredServerTime, isBeforeLaunch, LAUNCH_TIMESTAMP, launchRemaining } from "@/lib/launch-clock";
import { identityIntroBootScript } from "@/components/identity-intro";

describe("December 1 launch rules", () => {
  it("launches at midnight WAT, equivalent to November 30 at 23:00 UTC", () => {
    expect(LAUNCH_TIMESTAMP).toBe(Date.parse("2026-11-30T23:00:00Z"));
    expect(isBeforeLaunch(LAUNCH_TIMESTAMP - 1)).toBe(true);
    expect(isBeforeLaunch(LAUNCH_TIMESTAMP)).toBe(false);
    expect(isBeforeLaunch(LAUNCH_TIMESTAMP + 86400000)).toBe(false);
  });
  it("counts days, hours, minutes and seconds and never goes negative", () => {
    expect(launchRemaining(LAUNCH_TIMESTAMP - 93784000)).toEqual({ days: 1, hours: 2, minutes: 3, seconds: 4 });
    expect(launchRemaining(LAUNCH_TIMESTAMP - 1)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 1 });
    expect(launchRemaining(LAUNCH_TIMESTAMP + 1)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  });
  it("uses trusted server time and monotonic elapsed time, not device time", () => {
    expect(anchoredServerTime(LAUNCH_TIMESTAMP - 5000, 100, 4100)).toBe(LAUNCH_TIMESTAMP - 1000);
    expect(isBeforeLaunch(anchoredServerTime(LAUNCH_TIMESTAMP - 5000, 100, 5100))).toBe(false);
  });
  it("locks returning visitors without reading storage or starting the intro before launch", () => {
    localStorage.setItem("theoremTeamNewIdentitySeen", "1");
    document.documentElement.className = "";
    window.eval(identityIntroBootScript(LAUNCH_TIMESTAMP - 1));
    expect(document.documentElement.classList.contains("tt-launch-on")).toBe(true);
    expect(document.documentElement.classList.contains("tt-intro-on")).toBe(false);
    document.documentElement.className = "";
    localStorage.clear();
  });
});