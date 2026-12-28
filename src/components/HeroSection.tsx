"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Dumbbell, ShieldCheck } from "lucide-react";
import { BRANCHES } from "@/data/gymData";

interface HeroSectionProps {
  onOpenTrial: (branchId?: string) => void;
}

export default function HeroSection({ onOpenTrial }: HeroSectionProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 8;
    const rx = (0.5 - py) * 6;
    setTilt({
      rx,
      ry,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };
  const tickerCities = [
    "MUMBAI • BANDRA WEST",
    "BENGALURU • INDIRANAGAR",
    "NEW DELHI • HAUZ KHAS",
    "KOLKATA • PARK STREET",
    "HYDERABAD • JUBILEE HILLS",
    "PUNE • KOREGAON PARK",
    "CHENNAI • ALWARPET",
    "JAIPUR • C-SCHEME",
  ];

  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="keep-dark-text relative overflow-hidden min-h-[86vh] flex items-end pb-14 pt-24 sm:items-center sm:pb-20 [perspective:1200px]"
      >
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out"
          style={{
            transform: tilt.active
              ? `perspective(1200px) rotateX(${tilt.rx * 0.45}deg) rotateY(${tilt.ry * 0.45}deg) scale(1.04)`
              : "perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)",
          }}
        >
          <Image
            src="/images/hero-mumbai.jpg"
            alt="IronCore Gym flagship training floor in Mumbai"
            fill
            priority
            className="object-cover object-center opacity-55 animate-hero-bg"
          />
        </div>
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(600px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,90,31,0.16), transparent 65%)`,
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/80 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/60" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 [perspective:1200px]">
          <div
            className="max-w-3xl transition-transform duration-300 ease-out [transform-style:preserve-3d]"
            style={{
              transform: tilt.active
                ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(18px)`
                : "rotateX(0deg) rotateY(0deg) translateZ(0px)",
            }}
          >
            <div
              className="animate-hero-3d mb-5 inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/40 bg-[#FF5A1F]/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#FF8A5B] backdrop-blur-md"
              style={{ animationDelay: "0.05s" }}
            >
              <Dumbbell className="h-3.5 w-3.5" />
              <span>INDIA&apos;S PREMIER MULTI-BRANCH GYM CHAIN</span>
            </div>

            <h1
              className="animate-hero-3d font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-[#F4EFE6] sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "0.18s" }}
            >
              SERIOUS IRON.
              <br />
              <span className="bg-gradient-to-r from-[#FF5A1F] via-[#FF8547] to-[#D99B52] bg-clip-text text-transparent">
                ACROSS ALL INDIA.
              </span>
            </h1>

            <p
              className="animate-hero-3d mt-6 max-w-xl text-base leading-relaxed text-[#D4D4D8] sm:text-lg"
              style={{ animationDelay: "0.32s" }}
            >
              Train at <strong className="text-[#F4EFE6]">{BRANCHES.length} flagship gyms</strong>{" "}
              across Mumbai, Bengaluru, Delhi, Kolkata, Hyderabad, Pune, Chennai &amp; Jaipur with
              one <strong className="text-[#F4EFE6]">All-India Gym Pass</strong>. Competition racks,
              certified personal trainers, and contrast recovery.
            </p>

            <div
              className="animate-hero-3d mt-8 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "0.45s" }}
            >
              <button
                type="button"
                onClick={() => onOpenTrial()}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] px-7 py-3.5 text-sm font-bold text-white shadow-[0_0_32px_rgba(255,90,31,0.45)] transition hover:bg-[#ff6d38] cursor-pointer"
              >
                <span>Claim 1-Day Free Gym Pass</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#clubs"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-[#F4EFE6] backdrop-blur-md transition hover:border-white/40 hover:bg-white/10"
              >
                <span>Find Your Nearest Branch</span>
              </a>
            </div>

            {/* Key Metrics Strip */}
            <div
              className="animate-hero-3d mt-12 grid grid-cols-3 gap-4 border-t border-white/15 pt-7 max-w-xl"
              style={{ animationDelay: "0.58s" }}
            >
              <div>
                <div className="font-display text-2xl font-extrabold text-[#F4EFE6] sm:text-3xl">
                  08
                </div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  Indian Cities
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold text-[#F4EFE6] sm:text-3xl">
                  12,400+
                </div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  Active Gym Members
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5 font-display text-2xl font-extrabold text-[#D99B52] sm:text-3xl">
                  <span>1</span>
                  <ShieldCheck className="h-5 w-5 text-[#FF5A1F]" />
                </div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  All-India Pass
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pan-India Marquee */}
      <div className="relative z-20 border-t border-white/10 bg-[#121216] py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8">
          {[...tickerCities, ...tickerCities].map((city, idx) => (
            <div key={idx} className="flex items-center gap-8 whitespace-nowrap">
              <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#D99B52]">
                {city}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
