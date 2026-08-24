import { siteInfo } from "@/data/site-data";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--surface-line)",
        padding: "2rem 1.5rem",
        textAlign: "center",
        color: "var(--text-dim)",
        fontSize: "0.85rem",
      }}
    >
      {new Date().getFullYear()} {siteInfo.groupName}, {siteInfo.villageName} ·{" "}
      <a href={siteInfo.instagram} style={{ color: "var(--gold-soft)" }}>
        Instagram
      </a>
    </footer>
  );
}
