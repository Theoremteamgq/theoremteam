import { useEffect, useState } from "react";
import oldLogo from "@/assets/theorem-team-previous-icon.png.asset.json";
import newMark from "@/assets/theorem-team-new-mark.png.asset.json";
import { isBeforeLaunch } from "@/lib/launch-clock";

export const IDENTITY_INTRO_KEY = "theoremTeamNewIdentitySeen";

/** Runs before first paint so returning visitors never see the overlay. */
export function identityIntroBootScript(serverTime: number) {
  if (isBeforeLaunch(serverTime)) return `document.documentElement.classList.add("tt-launch-on");`;
  return `try{if(!localStorage.getItem("${IDENTITY_INTRO_KEY}")){window.__ttIntro=1;document.documentElement.classList.add("tt-intro-on")}}catch(e){window.__ttIntro=1;document.documentElement.classList.add("tt-intro-on")}`;
}

export function IdentityIntro() {
  const [done, setDone] = useState(false);

  const finish = () => {
    try { localStorage.setItem(IDENTITY_INTRO_KEY, "1"); } catch { /* storage blocked */ }
    document.documentElement.classList.remove("tt-intro-on");
    setDone(true);
  };

  useEffect(() => {
    if (!(window as unknown as { __ttIntro?: number }).__ttIntro) { setDone(true); return; }
    document.documentElement.classList.add("tt-intro-on");
    // Removal follows the on-screen animation itself, so slow hydration cannot
    // stretch the overlay past its intended ~5.5s.
    const el = document.querySelector<HTMLElement>(".tt-intro");
    const exit = el
      ?.getAnimations()
      .find((a) => ["tt-exit", "tt-fade-out"].includes((a as CSSAnimation).animationName ?? ""));
    if (exit) {
      void exit.finished.then(finish).catch(() => {});
      return;
    }
    const t = window.setTimeout(finish, 5600);
    return () => window.clearTimeout(t);
  }, []);

  if (done) return null;
  return (
    <div className="tt-intro" role="dialog" aria-label="Theorem Team new identity" aria-live="polite">
      <div className="tt-intro-stage">
        <div className="tt-intro-logos">
          <img className="tt-intro-old" src={oldLogo.url} alt="Previous Theorem Team logo" width={750} height={770} />
          <img className="tt-intro-new" src={newMark.url} alt="New Theorem Team logo" width={500} height={500} />
        </div>
        <div className="tt-intro-copy">
          <p className="tt-intro-name">THEOREM TEAM</p>
          <p className="tt-intro-tag">NEW IDENTITY.<br />BUILT FOR WHAT'S NEXT.</p>
        </div>
      </div>
      <button type="button" className="tt-intro-skip" onClick={finish}>SKIP →</button>
    </div>
  );
}
