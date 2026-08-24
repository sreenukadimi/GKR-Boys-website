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
        background: "rgba(28,16,36,0.85)",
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
        <a href="#top" style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600 }}>
          {siteInfo.groupName}
        </a>
        <nav style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
          {links.map((l) => (
            <a key={l.href} href={l.href} style={{ fontSize: "0.9rem", color: "var(--text-dim)" }}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href={siteInfo.instagram} className="btn btn-outline">
          Instagram
        </a>
      </div>
    </header>
  );
}
