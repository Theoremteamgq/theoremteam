import { useEffect, useRef, useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { IdentityIntro } from "@/components/identity-intro";
import { anchoredServerTime, isBeforeLaunch, launchRemaining } from "@/lib/launch-clock";
import { getLaunchServerTime } from "@/lib/launch-clock.functions";
import { meetingUrl } from "@/lib/consultation";
import cookingGif from "@/assets/launch-cooking.gif.asset.json";
import cookingStill from "@/assets/launch-cooking-still.png.asset.json";

export function LaunchLock({ serverTime, children }: { serverTime: number; children: ReactNode }) {
  const [stage, setStage] = useState<"locked" | "fading" | "open">(isBeforeLaunch(serverTime) ? "locked" : "open");
  const [remaining, setRemaining] = useState(() => launchRemaining(serverTime));
  const overlay = useRef<HTMLDivElement>(null);
  const [booking, setBooking] = useState(false);
  const readTime = useServerFn(getLaunchServerTime);

  useEffect(() => {
    if (stage !== "locked") return;
    document.documentElement.classList.add("tt-launch-on");
    document.documentElement.classList.remove("tt-intro-on", "hs-chat-open");
    overlay.current?.focus();
    let active = true;
    let syncing = false;
    let trustedTime = serverTime;
    let anchor = performance.now();
    let verified = false;
    const sync = async () => {
      if (syncing) return;
      syncing = true;
      try {
        const current = await readTime();
        if (!active) return;
        trustedTime = current;
        anchor = performance.now();
        verified = true;
        setRemaining(launchRemaining(current));
        if (!isBeforeLaunch(current)) setStage("fading");
      } catch { /* Keep the lock and retry; never fall back to the device clock. */ }
      finally { syncing = false; }
    };
    void sync();
    const tick = window.setInterval(() => {
      const now = anchoredServerTime(trustedTime, anchor, performance.now());
      setRemaining(launchRemaining(now));
      if (verified && !isBeforeLaunch(now)) setStage("fading");
    }, 100);
    const refresh = window.setInterval(() => { void sync(); }, 15000);
    const visibility = () => { if (!document.hidden) void sync(); };
    document.addEventListener("visibilitychange", visibility);
    return () => {
      active = false;
      window.clearInterval(tick);
      window.clearInterval(refresh);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [stage, serverTime, readTime]);

  useEffect(() => {
    if (stage !== "fading") return;
    const timer = window.setTimeout(() => {
      // Every visitor watching the countdown gets the reveal, even if previously seen.
      (window as unknown as { __ttIntro?: number }).__ttIntro = 1;
      document.documentElement.classList.add("tt-intro-on");
      document.documentElement.classList.remove("tt-launch-on");
      setStage("open");
    }, 450);
    return () => window.clearTimeout(timer);
  }, [stage]);

  const locked = stage !== "open";
  return <>
    <div className="tt-launch-site" inert={locked} aria-hidden={locked ? true : undefined}>{children}</div>
    {locked ? <div ref={overlay} tabIndex={-1} className={`tt-launch-lock${stage === "fading" ? " tt-launch-fading" : ""}`} role="dialog" aria-modal="true" aria-labelledby="tt-launch-title">
      <div className="tt-launch-content">
        <picture className="tt-launch-cooking">
          <source media="(prefers-reduced-motion: reduce)" srcSet={cookingStill.url} />
          <img src={cookingGif.url} alt="A man cooking" width={240} height={246} />
        </picture>
        <h1 id="tt-launch-title"><span>WE'VE BEEN BUILDING SOMETHING.</span><span>NOW IT'S YOUR TURN TO SEE IT.</span></h1>
        <p className="tt-launch-date">LAUNCHING DECEMBER 1, 2026</p>
        <div className="tt-launch-countdown" role="timer" aria-live="off" aria-label={`${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes, ${remaining.seconds} seconds until launch`}>
          {Object.entries(remaining).map(([label, value]) => <div className="tt-launch-unit" key={label}>
            <span className="tt-launch-number">{String(value).padStart(2, "0")}</span>
            <span className="tt-launch-label">{label}</span>
          </div>)}
        </div>
        <p className="tt-launch-time">12:00 AM WAT · UTC+1</p>
        <button type="button" className="tt-launch-talk" aria-expanded={booking} aria-controls="tt-launch-booking" onClick={() => setBooking((v) => !v)}>NEED TO TALK TO US BEFORE LAUNCH? <span aria-hidden="true">→</span></button>
        {booking ? <section id="tt-launch-booking" className="tt-launch-booking" aria-labelledby="tt-launch-booking-title">
          <h2 id="tt-launch-booking-title">LET'S TALK.</h2>
          <p>Have a project in mind? You can still book a conversation with Theorem Team before the new site launches.</p>
          <iframe src={`${meetingUrl}?embed=true`} title="Book a meeting with Theorem Team" loading="lazy" />
        </section> : null}
      </div>
    </div> : <IdentityIntro />}
  </>;
}