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
      className="relative min-h-screen bg-[#f3f6f3] text-[#13211c] selection:bg-[#1b5644] selection:text-white"
    >
      {/* Skip link untuk aksesibilitas keyboard (R-32) */}
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-[#1b5644] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Langsung ke konten utama
      </a>

      {/* Awan Pagi Lembut di Langit */}
      <Clouds />

      {/* Kawanan Burung Walet & Ranting di Langit Atas */}
      <FlyingBirds />

      {/* Navigasi Utama */}
      <Navbar />

      {/* Konten Utama */}
      <main id="konten-utama" className="relative z-10">
        {/* Bagian Langit Pagi & Daratan */}
        <Hero />
        <About />
        <Experience />
        <Folders />
        <Projects />

        {/* Transisi Horizon Menuju Zona Samudra Hijau Pinus Gelap */}
        <div
          aria-hidden="true"
          className="relative -mb-px w-full overflow-hidden bg-[#f3f6f3] leading-none"
        >
          <svg
            viewBox="0 0 1440 72"
            preserveAspectRatio="none"
            className="block h-10 w-full sm:h-16"
          >
            <path
              d="M0 32 C 260 66, 520 4, 840 34 C 1100 58, 1290 18, 1440 28 L 1440 72 L 0 72 Z"
              fill="#112420"
            />
          </svg>
        </div>

        {/* Zona Samudra Dalam: Ikan, Megalodon Interaktif, Keahlian & Kontak */}
        <div className="ocean-zone relative bg-gradient-to-b from-[#112420] to-[#0d1c19] text-[#eff5f2]">
          <OceanAtmosphere />
          <Megalodon />
          <Skills />
          <Contact />
        </div>
      </main>

      {/* Colophon Footer */}
      <Footer />
    </div>
  );
}
