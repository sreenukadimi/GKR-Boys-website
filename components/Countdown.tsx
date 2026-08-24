"use client";

import { useEffect, useState } from "react";

function getTimeLeft(target: string) {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown({ targetDate }: { targetDate: string }) {
  const [time, setTime] = useState<ReturnType<typeof getTimeLeft> | null>(null);

  useEffect(() => {
    setTime(getTimeLeft(targetDate));
    const id = setInterval(() => setTime(getTimeLeft(targetDate)), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  if (!time) {
    return null;
  }

  const units: [string, number][] = [
    ["Days", time.days],
    ["Hours", time.hours],
    ["Minutes", time.minutes],
    ["Seconds", time.seconds],
  ];

  return (
    <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
      {units.map(([label, value]) => (
        <div
          key={label}
          className="card"
          style={{ padding: "0.9rem 1.4rem", textAlign: "center", minWidth: 84 }}
        >
          <div style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", color: "var(--gold-soft)" }}>
            {String(value).padStart(2, "0")}
          </div>
          <div className="eyebrow" style={{ marginTop: "0.2rem" }}>
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}