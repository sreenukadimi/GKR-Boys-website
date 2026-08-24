import Image from "next/image";
import { gangPhotos, siteInfo } from "@/data/site-data";

export default function Gang() {
  return (
    <section id="gang" className="section">
      <div className="section-head">
        <p className="eyebrow">The Gang</p>
        <h2>{siteInfo.groupName}, together</h2>
        <p>The friends and volunteers who show up every year and make the celebration feel like home.</p>
      </div>
      <div className="grid grid-4">
        {gangPhotos.map((src, i) => (
          <div key={i} className="card fade-up" style={{ position: "relative", aspectRatio: "1" }}>
            <Image src={src} alt={`${siteInfo.groupName} group photo ${i + 1}`} fill style={{ objectFit: "cover" }} />
          </div>
        ))}
      </div>
    </section>
  );
}
