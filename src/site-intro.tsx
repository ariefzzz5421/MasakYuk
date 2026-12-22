"use client";
import { useEffect, useRef, useState } from "react";
import { ChefHat } from "lucide-react";
import { brand } from "./data/config";

const KEY = "masakyuk-intro-seen";

/**
 * Center Split Doors — site-opening intro.
 * Pre-paint gate (inline script in app/layout.tsx) sets
 * html[data-intro="play"|"skip"] before first paint from the session key,
 * prefers-reduced-motion, and ?intro=replay. The real page stays mounted
 * behind the overlay; the overlay only animates transform/opacity.
 */
export function SiteIntro() {
  const [phase, setPhase] = useState<"hold" | "opening" | "done">("hold");
  const timers = useRef<number[]>([]);

  const finish = () => {
    timers.current.forEach(clearTimeout);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    setPhase("done");
  };

  useEffect(() => {
    if (document.documentElement.dataset.intro !== "play") {
      setPhase("done");
      return;
    }
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    // Logo holds, then the two doors part from the center seam.
    // Total 1.20s: 0.38s hold + 0.82s split (cubic-bezier(.76,0,.24,1)).
    timers.current = [
      window.setTimeout(() => setPhase("opening"), 380),
      window.setTimeout(() => setPhase("done"), 1250),
    ];
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      timers.current.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === "done") return null;
  return (
    <div
      className={"siteIntro" + (phase === "opening" ? " opening" : "")}
      aria-label={"Intro " + brand}
    >
      <div className="introDoor introDoorLeft" />
      <div className="introDoor introDoorRight" />
      <div className="introLockup">
        <span className="introMark">
          <ChefHat size={44} strokeWidth={2.2} />
        </span>
        <span className="introWord">{brand}</span>
      </div>
      <button type="button" className="introSkip" onClick={finish}>
        Lewati
      </button>
    </div>
  );
}
