import Image from "next/image";
import { immersions } from "@/data/site-data";

export default function Nimarjanam() {
  return (
    <section id="nimarjanam" className="section">
      <div className="section-head">
        <p className="eyebrow">Immersion</p>
        <h2>Nimarjanam memories</h2>
        <p>The final send-off each year, with colors, water, drums, and the walk that closes the celebration.</p>
      </div>
      <div className="grid grid-3">
        {immersions.map((item) => (
          <div key={item.year} className="card fade-up">
            <div style={{ position: "relative", aspectRatio: "4 / 3", background: "var(--bg-soft)" }}>
              <Image src={item.image} alt={`${item.year} Nimarjanam immersion`} fill style={{ objectFit: "cover" }} />
            </div>
            <div style={{ padding: "1.2rem" }}>
              <h3 style={{ fontSize: "1.3rem" }}>{item.year}</h3>
              <p style={{ color: "var(--text-dim)", fontSize: "0.9rem", margin: "0.5rem 0" }}>{item.label}</p>
              {item.galleryLink && (
                <a href={item.galleryLink} className="btn btn-outline">
                  View Immersion Album
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
