"use client";

import { useEffect, useState } from "react";
import { siteInfo } from "@/data/site-data";
import Countdown from "./Countdown";
import AagamanLoader from "./AagamanLoader";

// Compares only the year/month/day (in the visitor's local time), so it
// works correctly regardless of what time of day someone opens the site.
function isFestivalToday(target: string) {
  const t = new Date(target);
  const now = new Date();
  return (
    t.getFullYear() === now.getFullYear() &&
    t.getMonth() === now.getMonth() &&
    t.getDate() === now.getDate()
  );
}

export default function FestivalArea() {
  // "checking" avoids a server/client mismatch — we only know the real
  // date once we're running in the browser.
  const [phase, setPhase] = useState<"checking" | "countdown" | "festival">("checking");

  useEffect(() => {
    if (!isFestivalToday(siteInfo.nextFestivalDate)) {
      setPhase("countdown");
      return;
    }
    // On the festival day: show the timer for a beat, then switch to the
    // greeting so the swap itself feels like a small reveal.
    setPhase("countdown");
    const id = setTimeout(() => setPhase("festival"), 500);
    return () => clearTimeout(id);
  }, []);

  if (phase === "checking") return null;

  if (phase === "countdown") {
    return (
      <div style={{ marginTop: "3.5rem" }}>
        <div style={{ marginBottom: "0.9rem" }}>
          <AagamanLoader />
        </div>
        <Countdown targetDate={siteInfo.nextFestivalDate} />
      </div>
    );
  }

  // phase === "festival"
  return (
    <div className="festival-greeting" style={{ marginTop: "3.5rem" }}>
      <div className="sparkle-field">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="sparkle"
            style={{
              left: `${(i * 37) % 100}%`,
              animationDelay: `${(i % 7) * 0.25}s`,
              animationDuration: `${2.4 + (i % 5) * 0.3}s`,
            }}
          />
        ))}
      </div>

      <p className="eyebrow greeting-eyebrow">🙏 {siteInfo.villageName} celebrates</p>
      <h2 className="greeting-title">Happy Vinayaka Chavithi!</h2>
      <p className="greeting-sub">
        Wishing you and your family joy, prosperity, and Lord Ganesha&apos;s blessings.
      </p>

      <style>{`
        .festival-greeting {
          position: relative;
          padding: 2rem 1.5rem;
          border-radius: 16px;
          background: var(--surface);
          border: 1px solid var(--surface-line);
          overflow: hidden;
          max-width: 520px;
          animation: greetIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes greetIn {
          from { opacity: 0; transform: translateY(14px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .greeting-eyebrow { margin: 0 0 0.6rem; }
        .greeting-title {
          font-size: clamp(1.8rem, 4.5vw, 2.6rem);
          font-weight: 600;
          margin: 0 0 0.6rem;
          background: linear-gradient(90deg, var(--gold-soft), var(--gold), var(--kumkum));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          background-size: 200% auto;
          animation: shine 3s linear infinite;
        }
        @keyframes shine {
  from { background-position: 200% center; }
  to { background-position: 0% center; }
}
        .greeting-sub {
          color: var(--text-dim);
          margin: 0;
          position: relative;
          z-index: 1;
        }
        .sparkle-field {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        .sparkle {
          position: absolute;
          top: -10px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--gold-soft);
          box-shadow: 0 0 8px 2px rgba(242, 200, 105, 0.7);
          animation-name: fall;
          animation-timing-function: ease-in;
          animation-iteration-count: infinite;
        }
        @keyframes fall {
          0% { transform: translateY(-10px) scale(0.6); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translateY(220px) scale(1); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
