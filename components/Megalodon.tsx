"use client";

import { useEffect, useRef } from "react";

const LOWERCASE_POOL = "abcdefghijklmnopqrstuvwxyz".split("");
const MAX_SNACKS = 10;
const MAX_EXITS = 10;
const MAX_CHOMPS = 4;

interface SnackLetter {
  active: boolean;
  char: string;
  x: number;
  y: number;
  vx: number;
  phase: number;
  el: HTMLSpanElement | null;
}

interface ExitParticle {
  active: boolean;
  char: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  life: number;
  maxLife: number;
  el: HTMLSpanElement | null;
}

interface ChompBurst {
  active: boolean;
  x: number;
  y: number;
  life: number;
  el: HTMLSpanElement | null;
}

interface DigestingItem {
  char: string;
  timer: number;
}

/**
 * Interactive Deep-Sea Megalodon
 * - Berenang mulus di zona samudra (#keahlian & #kontak) dengan DOM ref rAF (tanpa blocking click/scroll)
 * - Mengejar, membuka rahang, dan memakan huruf-huruf kecil melayang
 * - Huruf yang tertelan dicerna lalu keluar lagi dari bagian bawah ekor bersama gelembung
 * - Berhenti otomatis via IntersectionObserver saat pengguna berada di atas halaman
 */
export default function Megalodon() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sharkRef = useRef<HTMLDivElement | null>(null);
  const jawRef = useRef<SVGGElement | null>(null);
  const tailRef = useRef<SVGGElement | null>(null);

  const eatenTotalRef = useRef(0);

  const snacksRef = useRef<SnackLetter[]>(
    Array.from({ length: MAX_SNACKS }, () => ({
      active: false,
      char: "a",
      x: 0,
      y: 0,
      vx: 0,
      phase: 0,
      el: null,
    }))
  );

  const exitsRef = useRef<ExitParticle[]>(
    Array.from({ length: MAX_EXITS }, () => ({
      active: false,
      char: "a",
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rot: 0,
      vRot: 0,
      life: 0,
      maxLife: 1.6,
      el: null,
    }))
  );

  const chompsRef = useRef<ChompBurst[]>(
    Array.from({ length: MAX_CHOMPS }, () => ({
      active: false,
      x: 0,
      y: 0,
      life: 0,
      el: null,
    }))
  );

  const queueRef = useRef<DigestingItem[]>([]);
  const sharkStateRef = useRef({
    x: 200,
    y: 120,
    vx: 115,
    vy: 0,
    dir: 1 as 1 | -1,
    jawAngle: 0,
    chompSnap: 0,
    boostTimer: 0,
    wanderTargetX: 520,
    wanderTargetY: 200,
    wanderTimer: 0,
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const spawnSnack = (charInput?: string, targetX?: number, targetY?: number) => {
      const width = container.clientWidth || 800;
      const height = container.clientHeight || 900;

      const slot = snacksRef.current.find((s) => !s.active);
      if (!slot) return;

      const rawChar = (charInput || LOWERCASE_POOL[Math.floor(Math.random() * LOWERCASE_POOL.length)])
        .toLowerCase()
        .replace(/[^a-z]/g, "");
      const char = rawChar[0] || LOWERCASE_POOL[Math.floor(Math.random() * LOWERCASE_POOL.length)];

      // Sebarkan huruf di koridor terbuka laut agar terlihat jelas saat dimakan
      const corridorPick = Math.random();
      const defaultY =
        corridorPick < 0.38
          ? 45 + Math.random() * 85
          : corridorPick < 0.72
            ? height * 0.42 + Math.random() * 110
            : Math.max(80, height - 150) + Math.random() * 80;

      slot.active = true;
      slot.char = char;
      slot.x = targetX ?? 50 + Math.random() * Math.max(120, width - 100);
      slot.y = targetY ?? Math.min(height - 50, defaultY);
      slot.vx = (Math.random() - 0.5) * 18;
      slot.phase = Math.random() * Math.PI * 2;

      if (slot.el) {
        slot.el.textContent = char;
        slot.el.style.opacity = "1";
      }
    };

    // Seed awal huruf kecil di samudra
    for (let i = 0; i < 6; i++) {
      spawnSnack();
    }

    let isVisible = false;
    let rafId = 0;
    let lastTime = performance.now();
    let autoSpawnTimer = 0;

    const handleFeedEvent = (ev: Event) => {
      const customEv = ev as CustomEvent<{ text?: string; clientX?: number; clientY?: number }>;
      const rect = container.getBoundingClientRect();
      const baseX =
        customEv.detail?.clientX !== undefined
          ? Math.max(40, Math.min(container.clientWidth - 40, customEv.detail.clientX - rect.left))
          : undefined;
      const baseY =
        customEv.detail?.clientY !== undefined
          ? Math.max(40, Math.min(container.clientHeight - 60, customEv.detail.clientY - rect.top))
          : undefined;

      const text = (customEv.detail?.text || "").toLowerCase().replace(/[^a-z]/g, "");
      if (text.length > 0) {
        const count = Math.min(3, text.length);
        for (let i = 0; i < count; i++) {
          const ch = text[Math.floor(Math.random() * text.length)];
          const ox = baseX !== undefined ? baseX + (Math.random() - 0.5) * 80 : undefined;
          const oy = baseY !== undefined ? baseY + (Math.random() - 0.5) * 50 : undefined;
          spawnSnack(ch, ox, oy);
        }
      } else {
        for (let i = 0; i < 3; i++) {
          const ox = baseX !== undefined ? baseX + (Math.random() - 0.5) * 65 : undefined;
          const oy = baseY !== undefined ? baseY + (Math.random() - 0.5) * 45 : undefined;
          spawnSnack(undefined, ox, oy);
        }
      }
      sharkStateRef.current.boostTimer = 1.6;
    };

    // Klik di area kosong lautan untuk langsung menjatuhkan huruf kecil
    const parentEl = container.parentElement;
    const handleOceanClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || target.closest("a, button, input, textarea, select, form, label")) return;

      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

      spawnSnack(undefined, x, y);
      spawnSnack(undefined, Math.min(rect.width - 30, x + 26), Math.max(30, y - 16));
      sharkStateRef.current.boostTimer = 1.5;
    };

    window.addEventListener("megalodon-feed", handleFeedEvent);
    parentEl?.addEventListener("click", handleOceanClick);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      },
      { rootMargin: "150px" }
    );
    observer.observe(container);

    const tick = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const width = container.clientWidth || 800;
      const height = container.clientHeight || 900;
      const shark = sharkStateRef.current;

      // Auto-spawn huruf kecil baru secara berkala
      autoSpawnTimer += dt;
      const activeSnacksCount = snacksRef.current.filter((s) => s.active).length;
      if (autoSpawnTimer > 1.6 && activeSnacksCount < 6) {
        autoSpawnTimer = 0;
        spawnSnack();
      }

      // Cari huruf kecil terdekat
      let targetSnack: SnackLetter | null = null;
      let minDist = Infinity;
      const mouthX = shark.x + shark.dir * 66;
      const mouthY = shark.y + 4;

      for (const s of snacksRef.current) {
        if (!s.active) continue;
        const d = Math.hypot(s.x - mouthX, s.y - mouthY);
        if (d < minDist) {
          minDist = d;
          targetSnack = s;
        }
      }

      let desiredX = shark.wanderTargetX;
      let desiredY = shark.wanderTargetY;
      if (targetSnack) {
        desiredX = targetSnack.x;
        desiredY = targetSnack.y;
      } else {
        shark.wanderTimer -= dt;
        if (shark.wanderTimer <= 0) {
          shark.wanderTimer = 3.0;
          shark.wanderTargetX = 110 + Math.random() * Math.max(150, width - 220);
          shark.wanderTargetY = 80 + Math.random() * Math.max(180, height - 180);
        }
      }

      const dxTarget = desiredX - mouthX;
      const dyTarget = desiredY - mouthY;
      const distTarget = Math.hypot(dxTarget, dyTarget) || 1;

      const maxSpeed = shark.boostTimer > 0 ? 255 : targetSnack ? 185 : 110;
      if (shark.boostTimer > 0) shark.boostTimer -= dt;

      const steerVx = (dxTarget / distTarget) * maxSpeed;
      const steerVy = (dyTarget / distTarget) * maxSpeed;
      shark.vx += (steerVx - shark.vx) * Math.min(1, dt * 3.3);
      shark.vy += (steerVy - shark.vy) * Math.min(1, dt * 3.3);

      shark.x += shark.vx * dt;
      shark.y += shark.vy * dt;

      shark.x = Math.max(65, Math.min(width - 65, shark.x));
      shark.y = Math.max(50, Math.min(height - 65, shark.y));

      if (Math.abs(shark.vx) > 12) {
        shark.dir = shark.vx >= 0 ? 1 : -1;
      }

      const updatedMouthX = shark.x + shark.dir * 66;
      const updatedMouthY = shark.y + 4;
      let targetJaw = 0;

      if (targetSnack) {
        const dEat = Math.hypot(targetSnack.x - updatedMouthX, targetSnack.y - updatedMouthY);
        if (dEat < 115) {
          targetJaw = Math.min(28, ((115 - dEat) / 90) * 28);
        }
        if (dEat < 28) {
          const eatenChar = targetSnack.char;
          targetSnack.active = false;
          if (targetSnack.el) {
            targetSnack.el.style.opacity = "0";
          }

          shark.chompSnap = 0.24;
          eatenTotalRef.current += 1;
          window.dispatchEvent(
            new CustomEvent("megalodon-ate", { detail: { count: eatenTotalRef.current } })
          );

          // Dicerna lalu keluar dari bagian bawah ekor (~0.9 detik)
          queueRef.current.push({ char: eatenChar, timer: 0.9 });

          const burst = chompsRef.current.find((c) => !c.active);
          if (burst) {
            burst.active = true;
            burst.x = updatedMouthX;
            burst.y = updatedMouthY - 12;
            burst.life = 0.45;
            if (burst.el) {
              burst.el.style.opacity = "1";
            }
          }
        }
      }

      if (shark.chompSnap > 0) {
        shark.chompSnap -= dt;
        shark.jawAngle = 0;
      } else {
        shark.jawAngle += (targetJaw - shark.jawAngle) * Math.min(1, dt * 14);
      }

      const pitchDeg = Math.max(-18, Math.min(18, (shark.vy / 200) * 16)) * shark.dir;
      const tailWag = Math.sin(now * 0.008) * 11;

      if (sharkRef.current) {
        sharkRef.current.style.transform = `translate3d(${shark.x - 85}px, ${shark.y - 40}px, 0) scaleX(${shark.dir}) rotate(${pitchDeg}deg)`;
      }
      if (jawRef.current) {
        jawRef.current.style.transform = `rotate(${shark.jawAngle}deg)`;
      }
      if (tailRef.current) {
        tailRef.current.style.transform = `rotate(${tailWag}deg)`;
      }

      for (const s of snacksRef.current) {
        if (!s.active || !s.el) continue;
        s.phase += dt * 2.4;
        s.x += s.vx * dt;
        if (s.x < 28 || s.x > width - 28) s.vx *= -1;
        const bobY = Math.sin(s.phase) * 5;
        s.el.style.transform = `translate3d(${s.x - 12}px, ${s.y + bobY - 12}px, 0)`;
      }

      // Keluar kembali dari bagian bawah ekor Megalodon
      for (let i = queueRef.current.length - 1; i >= 0; i--) {
        queueRef.current[i].timer -= dt;
        if (queueRef.current[i].timer <= 0) {
          const digested = queueRef.current.splice(i, 1)[0];
          const exitSlot = exitsRef.current.find((e) => !e.active);
          if (exitSlot) {
            const tailBottomX = shark.x - shark.dir * 42;
            const tailBottomY = shark.y + 18;
            exitSlot.active = true;
            exitSlot.char = digested.char;
            exitSlot.x = tailBottomX;
            exitSlot.y = tailBottomY;
            exitSlot.vx = -shark.dir * (28 + Math.random() * 20);
            exitSlot.vy = 32 + Math.random() * 22;
            exitSlot.rot = (Math.random() - 0.5) * 40;
            exitSlot.vRot = (Math.random() - 0.5) * 180;
            exitSlot.life = exitSlot.maxLife;
            if (exitSlot.el) {
              exitSlot.el.textContent = `${digested.char}°`;
              exitSlot.el.style.opacity = "0.95";
            }
          }
        }
      }

      for (const e of exitsRef.current) {
        if (!e.active || !e.el) continue;
        e.life -= dt;
        if (e.life <= 0) {
          e.active = false;
          e.el.style.opacity = "0";
          continue;
        }
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        e.vy += 12 * dt;
        e.rot += e.vRot * dt;
        const fade = Math.min(1, e.life / 0.6);
        const scale = 0.72 + (e.life / e.maxLife) * 0.25;
        e.el.style.opacity = String(fade);
        e.el.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) rotate(${e.rot}deg) scale(${scale})`;
      }

      for (const c of chompsRef.current) {
        if (!c.active || !c.el) continue;
        c.life -= dt;
        if (c.life <= 0) {
          c.active = false;
          c.el.style.opacity = "0";
          continue;
        }
        c.y -= 28 * dt;
        c.el.style.opacity = String(c.life / 0.45);
        c.el.style.transform = `translate3d(${c.x - 16}px, ${c.y}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden && isVisible && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("megalodon-feed", handleFeedEvent);
      parentEl?.removeEventListener("click", handleOceanClick);
      document.removeEventListener("visibilitychange", handleVisibility);
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden select-none"
    >
      {/* Pool Huruf Kecil Melayang */}
      {Array.from({ length: MAX_SNACKS }).map((_, i) => (
        <span
          key={`snack-${i}`}
          ref={(el) => {
            snacksRef.current[i].el = el;
          }}
          style={{ opacity: 0 }}
          className="absolute top-0 left-0 inline-flex h-6 w-6 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-950/70 font-mono text-xs font-bold text-cyan-200 will-change-transform"
        />
      ))}

      {/* Pool Huruf Keluar dari Bagian Bawah Ekor */}
      {Array.from({ length: MAX_EXITS }).map((_, i) => (
        <span
          key={`exit-${i}`}
          ref={(el) => {
            exitsRef.current[i].el = el;
          }}
          style={{ opacity: 0 }}
          className="absolute top-0 left-0 font-mono text-[11px] font-bold text-amber-300/90 will-change-transform"
        />
      ))}

      {/* Efek Teks Gigitan (*chomp!*) */}
      {Array.from({ length: MAX_CHOMPS }).map((_, i) => (
        <span
          key={`chomp-${i}`}
          ref={(el) => {
            chompsRef.current[i].el = el;
          }}
          style={{ opacity: 0 }}
          className="absolute top-0 left-0 font-mono text-[11px] font-extrabold text-cyan-300 tracking-wide will-change-transform"
        >
          *chomp!*
        </span>
      ))}

      {/* MEGALODON RAKSASA */}
      <div
        ref={sharkRef}
        className="absolute top-0 left-0 w-[170px] h-[80px] opacity-90 will-change-transform"
      >
        <svg viewBox="0 0 180 80" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="megaBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e3a5f" />
              <stop offset="55%" stopColor="#0f2542" />
              <stop offset="100%" stopColor="#071426" />
            </linearGradient>
            <linearGradient id="megaBellyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>

          {/* Ekor Sabit Raksasa Megalodon */}
          <g ref={tailRef} style={{ transformOrigin: "38px 38px" }}>
            <path
              d="M 40 36 L 6 12 C 16 26, 20 33, 18 39 C 20 45, 16 53, 10 64 L 40 44 Z"
              fill="url(#megaBodyGrad)"
              stroke="#38bdf8"
              strokeWidth="0.9"
              strokeOpacity="0.65"
            />
          </g>

          {/* Sirip Punggung Tinggi & Sirip Kecil */}
          <path
            d="M 78 24 C 82 10, 92 3, 98 2 C 98 13, 102 20, 108 24 Z"
            fill="url(#megaBodyGrad)"
            stroke="#38bdf8"
            strokeWidth="0.9"
            strokeOpacity="0.7"
          />
          <path
            d="M 44 33 L 49 26 L 54 33 Z"
            fill="url(#megaBodyGrad)"
            stroke="#38bdf8"
            strokeWidth="0.7"
            strokeOpacity="0.55"
          />

          {/* Sirip Dubur (Bagian Bawah Pangkal Ekor) */}
          <path
            d="M 46 46 L 42 54 L 53 47 Z"
            fill="url(#megaBodyGrad)"
            stroke="#38bdf8"
            strokeWidth="0.7"
            strokeOpacity="0.55"
          />

          {/* Badan Atas & Kepala Moncong Tajam */}
          <path
            d="M 38 38 C 56 22, 92 18, 128 24 C 148 27, 166 32, 174 37 C 164 41, 146 41, 134 40 L 130 46 L 40 46 Z"
            fill="url(#megaBodyGrad)"
            stroke="#38bdf8"
            strokeWidth="1"
            strokeOpacity="0.8"
          />

          {/* Gigi Rahang Atas */}
          <path
            d="M 140 40 L 143 44 L 146 40 L 149 44 L 152 40 L 155 44 L 158 40 L 161 43 L 164 39"
            fill="#e0f2fe"
            stroke="#7dd3fc"
            strokeWidth="0.4"
          />

          {/* Rahang Bawah Artikulasi (Membuka saat mengejar huruf) */}
          <g ref={jawRef} style={{ transformOrigin: "132px 42px" }}>
            <path
              d="M 130 43 C 144 42, 160 41, 168 42 C 162 49, 146 52, 130 50 Z"
              fill="url(#megaBellyGrad)"
              stroke="#38bdf8"
              strokeWidth="0.85"
              strokeOpacity="0.75"
            />
            <path
              d="M 139 43 L 142 39 L 145 43 L 148 39 L 151 43 L 154 39 L 157 42 L 160 39 L 163 42"
              fill="#e0f2fe"
              stroke="#7dd3fc"
              strokeWidth="0.4"
            />
          </g>

          {/* Perut & Sirip Dada */}
          <path
            d="M 38 42 C 62 51, 98 54, 133 48 L 132 41 L 39 40 Z"
            fill="url(#megaBellyGrad)"
            stroke="#0ea5e9"
            strokeWidth="0.7"
            strokeOpacity="0.45"
          />
          <path
            d="M 102 46 C 110 58, 120 69, 127 72 C 124 62, 122 52, 120 46 Z"
            fill="url(#megaBodyGrad)"
            stroke="#38bdf8"
            strokeWidth="0.9"
            strokeOpacity="0.75"
          />

          {/* Celah Insang */}
          <g stroke="#38bdf8" strokeWidth="1" strokeOpacity="0.65" strokeLinecap="round">
            <path d="M 114 31 Q 112 37, 114 43" fill="none" />
            <path d="M 118 31 Q 116 37, 118 43" fill="none" />
            <path d="M 122 31 Q 120 37, 122 43" fill="none" />
            <path d="M 126 32 Q 124 37, 126 42" fill="none" />
          </g>

          {/* Mata Predator */}
          <circle cx="152" cy="33" r="2.2" fill="#38bdf8" />
          <circle cx="152.5" cy="32.6" r="0.9" fill="#082f49" />
        </svg>
      </div>
    </div>
  );
}
