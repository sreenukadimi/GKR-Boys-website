import { siteInfo } from "@/data/site-data";

export default function FindUs() {
  return (
    <section id="find-us" className="section">
      <div className="section-head">
        <p className="eyebrow">Find Us</p>
        <h2>{siteInfo.villageName}, {siteInfo.pincode}</h2>
        <p>Visit the pandal or reach out to the team for celebration updates and contributions.</p>
      </div>
      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
        <div className="card fade-up" style={{ padding: "1.6rem" }}>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "0.6rem" }}>{siteInfo.groupName}</h3>
          <p style={{ color: "var(--text-dim)" }}>
            {siteInfo.villageName} Village
            <br />
            {siteInfo.mandal}
            <br />
            {siteInfo.state}, {siteInfo.pincode}
          </p>
          {siteInfo.mapsLink && (
            <a href={siteInfo.mapsLink} className="btn btn-outline" style={{ marginTop: "1rem" }}>
              Open in Google Maps
            </a>
          )}
        </div>
        <div className="card fade-up" style={{ padding: "1.6rem" }}>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "0.6rem" }}>Contact Us</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", color: "var(--text-dim)" }}>
            {siteInfo.phones.map((p) => (
              <a key={p} href={`tel:${p}`}>
                {p}
              </a>
            ))}
            <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
