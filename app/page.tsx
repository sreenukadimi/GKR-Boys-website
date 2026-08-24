import Header from "@/components/Header";
import Hero from "@/components/Hero";
import IdolGallery from "@/components/IdolGallery";
import Nimarjanam from "@/components/Nimarjanam";
import Gang from "@/components/Gang";
import Members from "@/components/Members";
import Donate from "@/components/Donate";
import FindUs from "@/components/FindUs";
import Footer from "@/components/Footer";

function Garland() {
  return (
    <div className="garland">
      {Array.from({ length: 9 }).map((_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Garland />
      <IdolGallery />
      <div className="divider" />
      <Nimarjanam />
      <Garland />
      <Gang />
      <div className="divider" />
      <Members />
      <Garland />
      <Donate />
      <div className="divider" />
      <FindUs />
      <Footer />
    </>
  );
}
