import Image from "next/image";
import { idols } from "@/data/site-data";

export default function IdolGallery() {
  return (
    <section id="idols" className="section">
      <div className="section-head">
        <p className="eyebrow">Gallery</p>
        <h2>Our idols, year by year</h2>
        <p>A living archive of the Ganesha idols welcomed home by us, with sponsor notes and albums.</p>
      </div>
      <div className="grid grid-3">
        {idols.map((idol) => (
          <div key={idol.year} className="card fade-up">
            <div style={{ position: "relative", aspectRatio: "4 / 3", background: "var(--bg-soft)" }}>
              <Image src={idol.image} alt={`${idol.year} Ganesha idol`} fill style={{ objectFit: "cover" }} />
            </div>
            <div style={{ padding: "1.2rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <h3 style={{ fontSize: "1.3rem" }}>{idol.year}</h3>
                <span className="eyebrow">{idol.date}</span>
              </div>
              <p style={{ color: "var(--text-dim)", fontSize: "0.9rem", margin: "0.5rem 0" }}>
                {idol.status} · Idol sponsored by {idol.sponsoredBy}
              </p>
              {idol.galleryLink ? (
                <a href={idol.galleryLink} className="btn btn-outline" style={{ marginTop: "0.5rem" }}>
                  View Full Gallery
                </a>
              ) : (
                <span className="eyebrow">Gallery coming soon</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
