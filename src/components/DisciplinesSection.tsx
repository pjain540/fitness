"use client";

import React from "react";
import Image from "next/image";
import { Dumbbell, Timer, Zap, CheckCircle2 } from "lucide-react";
import { GYM_PROGRAMS } from "@/data/gymData";

interface DisciplinesSectionProps {
  activeId: string;
  onSelect: (id: string) => void;
}

export default function DisciplinesSection({ activeId, onSelect }: DisciplinesSectionProps) {
  const active = GYM_PROGRAMS.find((d) => d.id === activeId) || GYM_PROGRAMS[0];

  return (
    <section
      id="programs"
      className="scroll-mt-20 py-20 sm:py-28 border-b border-white/10 bg-[#0C0C0F]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#D99B52]">
            <Dumbbell className="h-4 w-4 text-[#FF5A1F]" />
            <span>GYM PROGRAMS &amp; ZONES</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F4EFE6] sm:text-5xl">
            Built for Strength, Hypertrophy &amp; Fat Loss.
          </h2>
          <p className="mt-3 text-base text-[#A1A1AA]">
            Every IronCore branch across India is outfitted with calibrated plates, turf lanes,
            personal coaching, and recovery suites.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Selector List */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            {GYM_PROGRAMS.map((item, idx) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelect(item.id)}
                  className={`group text-left rounded-2xl border p-5 transition-all duration-300 ease-out cursor-pointer ${
                    isSelected
                      ? "border-[#FF5A1F]/60 bg-[#15151A] shadow-[0_0_30px_rgba(255,90,31,0.1)]"
                      : "border-white/10 bg-[#121216]/60 hover:-translate-y-1 hover:border-white/25 hover:bg-[#121216]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-widest text-[#FF5A1F]">
                      0{idx + 1} • {item.tag}
                    </span>
                    <span className="font-mono text-xs text-[#A1A1AA]">{item.duration}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#F4EFE6]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#A1A1AA]">{item.subtitle}</p>
                </button>
              );
            })}
          </div>

          {/* Right: Visual Showcase */}
          <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#121216] overflow-hidden flex flex-col">
            <div className="relative h-72 sm:h-80 w-full">
              <Image
                src={active.image}
                alt={active.name}
                fill
                className="object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-[#121216]/25 to-transparent" />
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#09090B]/85 px-3 py-1 font-mono text-xs text-[#F4EFE6] backdrop-blur-md border border-white/10">
                  <Timer className="h-3.5 w-3.5 text-[#FF5A1F]" />
                  {active.duration}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#09090B]/85 px-3 py-1 font-mono text-xs text-[#D99B52] backdrop-blur-md border border-white/10">
                  <Zap className="h-3.5 w-3.5" />
                  {active.intensity} Intensity
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-[#FF5A1F]">
                  {active.tag}
                </div>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-[#F4EFE6] sm:text-3xl">
                  {active.name}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#D4D4D8]">
                  {active.description}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 border-t border-white/10 pt-6">
                {active.highlights.map((hl) => (
                  <div
                    key={hl}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#09090B]/70 px-3.5 py-2.5 text-xs font-medium text-[#F4EFE6]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF5A1F]" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
