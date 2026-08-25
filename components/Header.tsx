"use client";

import { siteInfo } from "@/data/site-data";

const links = [
  { href: "#idols", label: "Idols" },
  { href: "#nimarjanam", label: "Nimarjanam" },
  { href: "#gang", label: "The Gang" },
  { href: "#members", label: "Members" },
  { href: "#donate", label: "Donate" },
  { href: "#find-us", label: "Find Us" },
];

export default function Header() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(28,16,36,0.92)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid var(--surface-line)",
      }}
    >
      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          padding: "1rem 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        <a href="#top" style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600, flexShrink: 0 }}>
          {siteInfo.groupName}
        </a>

        {/* Nav: single scrollable line on all screen sizes, never wraps */}
        <nav className="nav-scroll">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <a href={siteInfo.instagram} className="btn btn-outline insta-btn">
          Instagram
        </a>
      </div>

      <style>{`
        .nav-scroll {
          display: flex;
          gap: 1.4rem;
          flex-wrap: nowrap;
          overflow-x: auto;
          white-space: nowrap;
          flex: 1 1 auto;
          justify-content: flex-end;
          scrollbar-width: none;
        }
        .nav-scroll::-webkit-scrollbar { display: none; }
        .nav-scroll a {
          font-size: 0.88rem;
          color: var(--text-dim);
          flex-shrink: 0;
        }
        .insta-btn { flex-shrink: 0; }
        @media (max-width: 640px) {
          .nav-scroll { justify-content: flex-start; }
          .insta-btn { display: none; }
        }
      `}</style>
    </header>
  );
}
