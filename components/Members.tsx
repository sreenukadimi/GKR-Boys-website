"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { members, siteInfo } from "@/data/site-data";

export default function Members() {
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isUserScrolling = useRef(false);
  const userScrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scrollToIndex = (i: number) => {
    const card = cardRefs.current[i];
    const track = trackRef.current;
    if (!card || !track) return;
    const offset = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
    track.scrollTo({ left: offset, behavior: "smooth" });
  };

  // Auto-advance every 4s, unless the visitor just swiped manually
  useEffect(() => {
    const id = setInterval(() => {
      if (isUserScrolling.current) return;
      setIndex((i) => {
        const next = (i + 1) % members.length;
        scrollToIndex(next);
        return next;
      });
    }, 4000);
    return () => clearInterval(id);
  }, []);

  // Detect manual swipes/scrolls and update which card is "current"
  const handleScroll = () => {
    isUserScrolling.current = true;
    if (userScrollTimeout.current) clearTimeout(userScrollTimeout.current);
    userScrollTimeout.current = setTimeout(() => {
      isUserScrolling.current = false;
    }, 3000);

    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let closestDist = Infinity;
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const dist = Math.abs(cardCenter - center);
      if (dist < closestDist) {
        closestDist = dist;
        closest = i;
      }
    });
    setIndex(closest);
  };

  const goTo = (i: number) => {
    isUserScrolling.current = true;
    if (userScrollTimeout.current) clearTimeout(userScrollTimeout.current);
    setIndex(i);
    scrollToIndex(i);
    userScrollTimeout.current = setTimeout(() => {
      isUserScrolling.current = false;
    }, 3000);
  };

  return (
    <section id="members" className="section">
      <div className="section-head">
        <p className="eyebrow">{siteInfo.groupName}</p>
        <h2>Meet our members</h2>
        <p>The dedicated members who work together every year to make the Ganesh Chaturthi celebrations successful. Swipe, or let it auto-rotate.</p>
      </div>

      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="members-track"
      >
        {members.map((m, i) => (
          <div
            key={m.name + i}
            ref={(el) => { cardRefs.current[i] = el; }}
            className="card members-card"
            style={{
              opacity: i === index ? 1 : 0.45,
              transform: i === index ? "scale(1)" : "scale(0.92)",
            }}
          >
            <div className="members-photo">
              <Image src={m.photo} alt={m.name} fill style={{ objectFit: "cover" }} />
            </div>
            <h3 style={{ fontSize: "1.25rem" }}>{m.name}</h3>
            <p className="eyebrow" style={{ marginTop: "0.4rem" }}>
              {m.role}
            </p>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginTop: "1.5rem" }}>
        {members.map((m, i) => (
          <button
            key={m.name + i}
            onClick={() => goTo(i)}
            aria-label={`Show ${m.name}`}
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              border: "none",
              cursor: "pointer",
              padding: 0,
              background: i === index ? "var(--gold)" : "var(--surface-line)",
              transition: "background 0.2s ease",
            }}
          />
        ))}
      </div>

      <style>{`
        .members-track {
          display: flex;
          gap: 1.2rem;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          padding: 0.5rem 40% 1rem;
          scrollbar-width: none;
        }
        .members-track::-webkit-scrollbar { display: none; }
        .members-card {
          flex: 0 0 auto;
          width: 220px;
          scroll-snap-align: center;
          padding: 1.8rem;
          text-align: center;
          transition: opacity 0.35s ease, transform 0.35s ease;
        }
        .members-photo {
          position: relative;
          width: 120px;
          height: 120px;
          margin: 0 auto 1rem;
          border-radius: 50%;
          overflow: hidden;
          border: 3px solid var(--gold);
          box-shadow: 0 0 0 6px rgba(231,172,62,0.12);
        }
        @media (max-width: 640px) {
          .members-track { padding: 0.5rem 18% 1rem; }
          .members-card { width: 190px; }
        }
      `}</style>
    </section>
  );
}