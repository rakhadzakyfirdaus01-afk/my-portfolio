import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Folders from "@/components/Folders";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FlyingBirds from "@/components/FlyingBirds";
import OceanAtmosphere from "@/components/OceanAtmosphere";
import Megalodon from "@/components/Megalodon";
import Clouds from "@/components/Clouds";

export default function Home() {
  return (
    <div
      id="top"
      className="relative min-h-screen bg-[#f4f8fa] text-[#102330] selection:bg-[#145374] selection:text-white"
    >
      {/* Skip link untuk aksesibilitas keyboard (R-32) */}
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-[#145374] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Langsung ke konten utama
      </a>

      {/* Sapuan Langit Pagi Alami (Alam Udara) di bagian atas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 z-0 h-[760px] bg-gradient-to-b from-[#dcebf5] via-[#eaf3f8] to-[#f4f8fa]"
      />

      {/* Awan Kumulus Pagi di Alam Udara */}
      <Clouds />

      {/* Kawanan Burung Walet & Ranting di Langit Atas */}
      <FlyingBirds />

      {/* Navigasi Utama */}
      <Navbar />

      {/* Konten Utama */}
      <main id="konten-utama" className="relative z-10">
        {/* Bagian Alam Udara & Pesisir */}
        <Hero />
        <About />
        <Experience />
        <Folders />
        <Projects />

        {/* Transisi Permukaan Ombak Berlapis (Dari Udara Terang Menyelam ke Lautan Dalam) */}
        <div
          aria-hidden="true"
          className="relative -mb-px w-full overflow-hidden bg-[#f4f8fa] leading-none"
        >
          <svg
            viewBox="0 0 1440 112"
            preserveAspectRatio="none"
            className="block h-16 w-full sm:h-24"
          >
            {/* Lapisan Buih / Permukaan Dangkal */}
            <path
              d="M0 44 C 220 12, 460 68, 740 34 C 1020 2, 1260 56, 1440 28 L 1440 112 L 0 112 Z"
              fill="#cce0ec"
            />
            {/* Lapisan Arus Tengah Pesisir */}
            <path
              d="M0 62 C 280 92, 540 26, 860 56 C 1110 80, 1290 36, 1440 50 L 1440 112 L 0 112 Z"
              fill="#1c5674"
            />
            {/* Lapisan Permukaan Laut Pelagis */}
            <path
              d="M0 78 C 260 52, 520 96, 840 68 C 1100 46, 1300 84, 1440 66 L 1440 112 L 0 112 Z"
              fill="#0e3449"
            />
          </svg>
        </div>

        {/* Zona Alam Lautan Dalam: Sinar Bawah Air, Ikan, Megalodon Interaktif, Keahlian & Kontak */}
        <div className="ocean-zone relative bg-gradient-to-b from-[#0e3449] via-[#0b283a] to-[#081e2d] text-[#edf5f9]">
          <OceanAtmosphere />
          <Megalodon />
          <Skills />
          <Contact />
        </div>
      </main>

      {/* Colophon Dasar Laut */}
      <Footer />
    </div>
  );
}
