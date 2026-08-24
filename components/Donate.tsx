"use client";

import Image from "next/image";
import { siteInfo, donationCauses } from "@/data/site-data";

export default function Donate() {
  const copyUpi = () => {
    navigator.clipboard?.writeText(siteInfo.upiId);
  };

  return (
    <section id="donate" className="section">
      <div className="section-head">
        <p className="eyebrow">Support</p>
        <h2>Chip in for next year</h2>
        <p>Contributions support the pandal, decorations, prasadam, sound system, idol, and lucky draw gifts.</p>
      </div>
      <div className="card fade-up" style={{ display: "flex", flexWrap: "wrap", gap: "2rem", padding: "2rem" }}>
        <div style={{ position: "relative", width: 180, height: 180, flexShrink: 0, borderRadius: 12, overflow: "hidden" }}>
          <Image src="/images/misc/qr-code.jpg" alt="UPI QR code" fill style={{ objectFit: "cover" }} />
        </div>
        <div style={{ flex: 1, minWidth: 240 }}>
          <h3 style={{ fontSize: "1.3rem", marginBottom: "0.5rem" }}>Support {siteInfo.groupName}</h3>
          <p style={{ color: "var(--text-dim)", fontSize: "0.9rem" }}>
            Scan the QR code or use the UPI ID below from any UPI app.
          </p>
          <p className="eyebrow" style={{ marginTop: "1rem" }}>
            UPI ID
          </p>
          <div style={{ display: "flex", gap: "0.6rem", alignItems: "center", marginTop: "0.3rem" }}>
            <span style={{ fontFamily: "var(--font-mono)" }}>{siteInfo.upiId}</span>
            <button onClick={copyUpi} className="btn btn-outline" style={{ padding: "0.35rem 0.8rem", fontSize: "0.8rem" }}>
              Copy
            </button>
          </div>
          <a
            href={`upi://pay?pa=${siteInfo.upiId}&pn=${encodeURIComponent(siteInfo.groupName)}&tn=Ganesh Donation&cu=INR`}
            className="btn btn-primary"
            style={{ marginTop: "1.2rem" }}
          >
            Donate via UPI
          </a>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
            {donationCauses.map((c) => (
              <span
                key={c}
                className="eyebrow"
                style={{ border: "1px solid var(--surface-line)", borderRadius: 999, padding: "0.3rem 0.7rem" }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
