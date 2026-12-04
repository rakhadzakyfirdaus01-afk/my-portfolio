"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

const NAV_LINKS = [
  { id: "tentang", label: "Tentang" },
  { id: "pendidikan", label: "Pendidikan" },
  { id: "proyek", label: "Proyek" },
  { id: "keahlian", label: "Keahlian" },
  { id: "kontak", label: "Kontak" },
];

export default function Navbar() {
  const [activeTab, setActiveTab] = useState("tentang");
  const activeTabRef = useRef("tentang");
  const clickLockUntilRef = useRef(0);

  useEffect(() => {
    let ticking = false;

    const updateActiveSection = () => {
      if (performance.now() < clickLockUntilRef.current) {
        return;
      }

      // Jika sudah mendekati bagian paling bawah halaman, selalu aktifkan Kontak
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        if (activeTabRef.current !== "kontak") {
          activeTabRef.current = "kontak";
          setActiveTab("kontak");
        }
        return;
      }

      // Gunakan getBoundingClientRect agar akurat meski section berada di dalam wrapper relative
      const triggerY = 160;
      let currentSection = "tentang";

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          currentSection = link.id;
        }
      }

      if (activeTabRef.current !== currentSection) {
        activeTabRef.current = currentSection;
        setActiveTab(currentSection);
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateActiveSection();
          ticking = false;
        });
        ticking = true;
      }
    };

    const cancelClickLock = () => {
      clickLockUntilRef.current = 0;
    };

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", cancelClickLock, { passive: true });
    window.addEventListener("touchstart", cancelClickLock, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", cancelClickLock);
      window.removeEventListener("touchstart", cancelClickLock);
    };
  }, []);

  const handleNavClick = (id: string) => {
    clickLockUntilRef.current = performance.now() + 1500;
    activeTabRef.current = id;
    setActiveTab(id);
  };

  return (
    <header className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 z-50 w-[96%] sm:w-[94%] max-w-2xl">
      <div className="flex items-center justify-between gap-1 sm:gap-1.5 rounded-full border border-sky-900/50 bg-[#08101f]/95 px-2 sm:px-3 py-1.5 shadow-2xl">
        {/* Brand Avatar (Desktop/Tablet) */}
        <Link
          href="#tentang"
          onClick={() => handleNavClick("tentang")}
          className="hidden sm:flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-600 text-xs font-bold text-white shadow-md shadow-sky-500/25 transition-transform hover:scale-105"
        >
          R
        </Link>

        {/* Navigation Links */}
        <nav className="flex flex-1 min-w-0 sm:flex-initial items-center justify-between sm:justify-center gap-0.5 sm:gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => handleNavClick(link.id)}
                className={`rounded-full px-1.5 min-[400px]:px-2 sm:px-3 py-1 sm:py-1.5 text-[10.5px] min-[400px]:text-[11px] sm:text-xs font-medium whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? "bg-sky-600 text-white font-semibold shadow-sm shadow-sky-500/20"
                    : "text-zinc-300 hover:text-white hover:bg-zinc-800/60"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* WhatsApp Quick Link */}
        <a
          href="https://wa.me/6281228358630?text=Halo%20Rakha,%20saya%20melihat%20portofolio%20Anda."
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-7 w-7 sm:h-8 sm:w-auto sm:px-3 shrink-0 items-center justify-center gap-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-semibold hover:bg-sky-500 hover:text-white transition-colors duration-200"
          title="Hubungi via WhatsApp"
        >
          <MessageCircle size={14} />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </header>
  );
}
