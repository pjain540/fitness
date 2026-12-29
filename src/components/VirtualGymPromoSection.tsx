"use client";

import React from "react";
import Link from "next/link";
import { Box, Gamepad2, ArrowUpRight, Dumbbell, Flame, Sparkles } from "lucide-react";

export default function VirtualGymPromoSection() {
  return (
    <section id="virtual-gym" className="scroll-mt-20 py-20 sm:py-28 border-b border-white/10 bg-[#09090B]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#FF5A1F]/40 bg-gradient-to-br from-[#1B1412] via-[#121216] to-[#0C0C10] p-8 sm:p-12 shadow-[0_24px_60px_-18px_rgba(255,90,31,0.22)]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/40 bg-[#FF5A1F]/15 px-3.5 py-1 font-mono text-xs uppercase tracking-widest text-[#FF8A5B]">
                <Box className="h-3.5 w-3.5" />
                <span>INTERACTIVE 3D GYM PLAYGROUND</span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#F4EFE6] sm:text-5xl">
                Walk &amp; Train Inside Our 3D Virtual Gym.
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#D4D4D8]">
                Control your own 3D athlete with <strong className="text-[#F4EFE6]">WASD</strong>{" "}
                or click-to-walk, test our Squat Rack, Dumbbell Bench, Sprint Treadmill, Heavy
                Punching Bag, and 4°C Cold Plunge Pod before stepping into a branch.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {[
                  "3D Character Control",
                  "5 Interactive Equipment Stations",
                  "Live Reps & Calories HUD",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-xs text-[#F4EFE6]"
                  >
                    <Sparkles className="h-3 w-3 text-[#FF5A1F]" />
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/virtual-gym"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#FF5A1F] px-7 py-4 text-sm font-bold text-white shadow-[0_0_32px_rgba(255,90,31,0.45)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ff6d38]"
                >
                  <Gamepad2 className="h-5 w-5" />
                  <span>Open 3D Gym Playground</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Interactive Visual Preview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/15 bg-[#09090B]/90 p-6 space-y-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF5A1F]/60">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-xs text-[#D99B52]">THREE.JS • LIVE 3D FLOOR</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    READY
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Dumbbell, title: "Squat Rack", sub: "Barbell Squats" },
                    { icon: Flame, title: "Treadmill", sub: "Sprint Intervals" },
                    { icon: Dumbbell, title: "Dumbbell Bench", sub: "Bicep Curls" },
                    { icon: Sparkles, title: "Cold Plunge", sub: "Restore Stamina" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-white/10 bg-[#121216] p-3.5"
                      >
                        <Icon className="h-4 w-4 text-[#FF5A1F]" />
                        <div className="mt-2 font-display text-sm font-bold text-[#F4EFE6]">
                          {item.title}
                        </div>
                        <div className="font-mono text-[11px] text-[#A1A1AA]">{item.sub}</div>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-xl border border-white/10 bg-[#121216] px-4 py-3 font-mono text-xs text-[#A1A1AA] flex items-center justify-between">
                  <span>CONTROLS: WASD + E</span>
                  <span className="text-[#FF5A1F]">ORBIT CAMERA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
