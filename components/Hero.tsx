import { siteInfo } from "@/data/site-data";
import Countdown from "./Countdown";

export default function Hero() {
  return (
    <section id="top" style={{ position: "relative", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 20% 20%, rgba(231,172,62,0.18), transparent 45%), radial-gradient(circle at 80% 0%, rgba(192,72,63,0.18), transparent 40%)",
        }}
      />
      <div className="section" style={{ paddingTop: "5.5rem", position: "relative" }}>
        <p className="eyebrow">
          {siteInfo.villageName}, {siteInfo.pincode} · Ganesh Chaturthi community archive
        </p>
        <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4rem)", fontWeight: 600, margin: "0.8rem 0 1rem", maxWidth: 720 }}>
          {siteInfo.groupName}
        </h1>
        <p style={{ color: "var(--text-dim)", maxWidth: 560, fontSize: "1.05rem" }}>{siteInfo.tagline}</p>
        <div style={{ display: "flex", gap: "0.9rem", marginTop: "2rem", flexWrap: "wrap" }}>
          <a href="#idols" className="btn btn-primary">
            View Gallery
          </a>
          <a href="#donate" className="btn btn-outline">
            Support Next Year
          </a>
        </div>

        <div style={{ marginTop: "3.5rem" }}>
          <p className="eyebrow" style={{ marginBottom: "0.8rem" }}>
            Aagaman loading…
          </p>
          <Countdown targetDate={siteInfo.nextFestivalDate} />
        </div>
      </div>
    </section>
  );
}
