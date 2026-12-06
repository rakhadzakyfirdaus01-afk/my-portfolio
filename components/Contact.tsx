"use client";

import { useState } from "react";
import { MessageCircle, Mail, MapPin, Send } from "lucide-react";

function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Contact() {
  const [pesan, setPesan] = useState("");
  const [nama, setNama] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const handleSendWA = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = nama.trim();
    const trimmedMsg = pesan.trim();

    if (!trimmedName || !trimmedMsg) {
      setErrorMsg("Isi nama dan pesan terlebih dahulu sebelum mengirim ke WhatsApp.");
      setStatusMsg("");
      return;
    }

    setErrorMsg("");
    const text = encodeURIComponent(`Halo Rakha, saya ${trimmedName}.\n\n${trimmedMsg}`);
    window.open(`https://wa.me/6281228358630?text=${text}`, "_blank", "noopener,noreferrer");
    setStatusMsg("Jendela chat WhatsApp dibuka dengan pesan yang sudah Anda tulis.");
  };

  return (
    <section
      id="kontak"
      className="relative z-10 scroll-mt-20 border-t border-[#26536b] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Kolom Kiri: Daftar Saluran Kontak Bergaris */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium text-[#8ed5ea]">
              06 / Kontak
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#edf5f9] sm:text-4xl">
              Hubungi Saya
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#b8d2e0]">
              Terbuka untuk diskusi proyek web, kesempatan magang, atau kerja sama pengembangan aplikasi.
            </p>

            <ul className="mt-7 divide-y divide-[#26536b] border-y border-[#26536b]">
              <li>
                <a
                  href="https://wa.me/6281228358630?text=Halo%20Rakha,%20saya%20melihat%20portofolio%20Anda."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[56px] items-center gap-3.5 py-3.5 text-[#edf5f9] transition-colors hover:text-[#8ed5ea]"
                >
                  <MessageCircle size={18} aria-hidden="true" className="shrink-0 text-[#8ed5ea]" />
                  <div className="min-w-0">
                    <div className="text-xs text-[#b8d2e0]">WhatsApp</div>
                    <div className="text-sm font-semibold">+62 812-2835-8630</div>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href="mailto:rakhadzakyfirdaus01@gmail.com"
                  className="flex min-h-[56px] items-center gap-3.5 py-3.5 text-[#edf5f9] transition-colors hover:text-[#8ed5ea]"
                >
                  <Mail size={18} aria-hidden="true" className="shrink-0 text-[#8ed5ea]" />
                  <div className="min-w-0">
                    <div className="text-xs text-[#b8d2e0]">Email</div>
                    <div className="truncate text-sm font-semibold">
                      rakhadzakyfirdaus01@gmail.com
                    </div>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href="https://github.com/rakhadzakyfirdaus01-afk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[56px] items-center gap-3.5 py-3.5 text-[#edf5f9] transition-colors hover:text-[#8ed5ea]"
                >
                  <GithubIcon className="h-[18px] w-[18px] shrink-0 text-[#8ed5ea]" />
                  <div className="min-w-0">
                    <div className="text-xs text-[#b8d2e0]">GitHub</div>
                    <div className="text-sm font-semibold">rakhadzakyfirdaus01-afk</div>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href="https://www.instagram.com/d_fr_rak"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[56px] items-center gap-3.5 py-3.5 text-[#edf5f9] transition-colors hover:text-[#8ed5ea]"
                >
                  <InstagramIcon className="h-[18px] w-[18px] shrink-0 text-[#8ed5ea]" />
                  <div className="min-w-0">
                    <div className="text-xs text-[#b8d2e0]">Instagram</div>
                    <div className="text-sm font-semibold">@d_fr_rak</div>
                  </div>
                </a>
              </li>

              <li className="flex min-h-[56px] items-center gap-3.5 py-3.5 text-[#edf5f9]">
                <MapPin size={18} aria-hidden="true" className="shrink-0 text-[#8ed5ea]" />
                <div>
                  <div className="text-xs text-[#b8d2e0]">Domisili</div>
                  <div className="text-sm font-semibold">Sidoarjo, Jawa Timur, Indonesia</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Kolom Kanan: Form Kirim Pesan ke WhatsApp */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#26536b] bg-[#133d54] p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-[#edf5f9]">
                Kirim Pesan Cepat
              </h3>
              <p className="mt-1.5 text-sm text-[#b8d2e0]">
                Isi formulir singkat ini untuk langsung membuka percakapan WhatsApp.
              </p>

              <form onSubmit={handleSendWA} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="contact-nama"
                    className="mb-1.5 block text-sm font-semibold text-[#edf5f9]"
                  >
                    Nama Anda
                  </label>
                  <input
                    id="contact-nama"
                    name="nama"
                    type="text"
                    value={nama}
                    onChange={(e) => {
                      setNama(e.target.value);
                      if (errorMsg) setErrorMsg("");
                    }}
                    placeholder="Nama lengkap Anda"
                    className="min-h-[44px] w-full rounded-lg border border-[#5a92ae] bg-[#092231] px-4 py-2.5 text-sm text-[#edf5f9] placeholder-[#9bbbd0]"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-pesan"
                    className="mb-1.5 block text-sm font-semibold text-[#edf5f9]"
                  >
                    Pesan atau Pertanyaan
                  </label>
                  <textarea
                    id="contact-pesan"
                    name="pesan"
                    rows={4}
                    value={pesan}
                    onChange={(e) => {
                      setPesan(e.target.value);
                      if (errorMsg) setErrorMsg("");
                    }}
                    placeholder="Tulis pesan atau detail diskusi di sini"
                    className="w-full resize-y rounded-lg border border-[#5a92ae] bg-[#092231] px-4 py-3 text-sm text-[#edf5f9] placeholder-[#9bbbd0]"
                    required
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-lg border border-[#d69e6a] bg-[#2a1f14] px-3.5 py-2.5 text-xs font-medium text-[#f5dec3]"
                  >
                    {errorMsg}
                  </p>
                )}

                {statusMsg && (
                  <p
                    role="status"
                    className="rounded-lg border border-[#5a92ae] bg-[#081e2d] px-3.5 py-2.5 text-xs font-medium text-[#8ed5ea]"
                  >
                    {statusMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#8ed5ea] px-6 py-3 text-sm font-semibold text-[#081e2d] transition-colors hover:bg-[#a6dff0] active:bg-[#75c5dd]"
                >
                  <Send size={15} aria-hidden="true" />
                  <span>Kirim Pesan ke WhatsApp</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
