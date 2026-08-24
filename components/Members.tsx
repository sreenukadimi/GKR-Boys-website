import Image from "next/image";
import { members, siteInfo } from "@/data/site-data";

export default function Members() {
  return (
    <section id="members" className="section">
      <div className="section-head">
        <p className="eyebrow">{siteInfo.groupName}</p>
        <h2>Meet our members</h2>
        <p>The dedicated members who work together every year to make the Ganesh Chaturthi celebrations successful.</p>
      </div>
      <div className="grid grid-4">
        {members.map((m, i) => (
          <div key={i} className="fade-up" style={{ textAlign: "center" }}>
            <div
              style={{
                position: "relative",
                width: 110,
                height: 110,
                margin: "0 auto 0.9rem",
                borderRadius: "50%",
                overflow: "hidden",
                border: "2px solid var(--gold)",
              }}
            >
              <Image src={m.photo} alt={m.name} fill style={{ objectFit: "cover" }} />
            </div>
            <h3 style={{ fontSize: "1.05rem" }}>{m.name}</h3>
            <p className="eyebrow" style={{ marginTop: "0.2rem" }}>
              {m.role}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
