"use client";

import React, { useState } from "react";
import { Activity, ArrowUpRight, Flame, Scale, Sparkles } from "lucide-react";

interface BmiBodyIndexSectionProps {
  onOpenTrial: (branchId?: string) => void;
}

type Gender = "male" | "female";

const ACTIVITY_LEVELS = [
  { label: "Light", factor: 1.375, desc: "1–2 workouts/wk" },
  { label: "Moderate", factor: 1.55, desc: "3–4 workouts/wk" },
  { label: "Active", factor: 1.725, desc: "5–6 workouts/wk" },
  { label: "Athlete", factor: 1.9, desc: "Daily intense" },
];

export default function BmiBodyIndexSection({ onOpenTrial }: BmiBodyIndexSectionProps) {
  const [gender, setGender] = useState<Gender>("male");
  const [age, setAge] = useState(26);
  const [heightCm, setHeightCm] = useState(174);
  const [weightKg, setWeightKg] = useState(72);
  const [activityIdx, setActivityIdx] = useState(1);

  const heightM = heightCm / 100;
  const bmi = Number((weightKg / (heightM * heightM)).toFixed(1));

  // Convert cm to ft/in for Indian users
  const totalInches = Math.round(heightCm / 2.54);
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;

  // Deurenberg Body Fat % estimate
  const sexFactor = gender === "male" ? 1 : 0;
  const bodyFat = Math.max(
    5,
    Math.min(50, Number((1.2 * bmi + 0.23 * age - 10.8 * sexFactor - 5.4).toFixed(1)))
  );

  // Mifflin-St Jeor BMR & TDEE
  const bmr =
    gender === "male"
      ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
      : 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  const tdee = Math.round(bmr * ACTIVITY_LEVELS[activityIdx].factor);

  // BMI category & gauge position (clamped 15 to 38)
  let category = "Healthy Weight";
  let categoryColor = "text-emerald-400";
  let badgeBg = "bg-emerald-500/15 border-emerald-500/30 text-emerald-400";
  let recommendedProgram = "Strength & Hypertrophy";

  if (bmi < 18.5) {
    category = "Underweight";
    categoryColor = "text-sky-400";
    badgeBg = "bg-sky-500/15 border-sky-500/30 text-sky-400";
    recommendedProgram = "Strength & Hypertrophy (Lean Gain)";
  } else if (bmi >= 25 && bmi < 30) {
    category = "Overweight";
    categoryColor = "text-[#D99B52]";
    badgeBg = "bg-[#D99B52]/15 border-[#D99B52]/35 text-[#D99B52]";
    recommendedProgram = "Functional & Turf HIIT";
  } else if (bmi >= 30) {
    category = "High BMI";
    categoryColor = "text-[#FF5A1F]";
    badgeBg = "bg-[#FF5A1F]/15 border-[#FF5A1F]/35 text-[#FF5A1F]";
    recommendedProgram = "1-on-1 Personal Training";
  }

  const gaugePct = Math.max(0, Math.min(100, ((bmi - 15) / (38 - 15)) * 100));

  return (
    <section
      id="bmi-calculator"
      className="scroll-mt-20 py-20 sm:py-28 border-b border-white/10 bg-[#0C0C0F]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
            <Scale className="h-4 w-4" />
            <span>INTERACTIVE BODY INDEX</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F4EFE6] sm:text-5xl">
            BMI &amp; Body Composition Estimator.
          </h2>
          <p className="mt-3 text-base text-[#A1A1AA]">
            Dial in your height, weight, and activity level to estimate your BMI, body-fat
            percentage, and daily calorie targets before your first InBody scan.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Interactive Controls */}
          <div className="lg:col-span-6 rounded-3xl border border-white/10 bg-[#121216] p-6 sm:p-8 space-y-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#FF5A1F]/40">
            {/* Gender + Age */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                  Gender
                </label>
                <div className="grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#09090B]/60 p-1">
                  {(["male", "female"] as Gender[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      className={`rounded-lg py-2 font-mono text-xs uppercase transition cursor-pointer ${
                        gender === g
                          ? "bg-[#FF5A1F] text-white font-semibold"
                          : "text-[#A1A1AA] hover:text-[#F4EFE6]"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                  <span>Age</span>
                  <span className="text-[#F4EFE6] font-bold">{age} yrs</span>
                </div>
                <input
                  type="range"
                  min={16}
                  max={70}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  aria-label="Age in years"
                  className="w-full accent-[#FF5A1F] cursor-pointer mt-2"
                />
              </div>
            </div>

            {/* Height Slider */}
            <div>
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                <span>Height</span>
                <span className="text-[#F4EFE6] font-bold">
                  {heightCm} cm ({feet}&apos;{inches}&quot;)
                </span>
              </div>
              <input
                type="range"
                min={140}
                max={210}
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                aria-label="Height in centimeters"
                className="w-full accent-[#FF5A1F] cursor-pointer"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-[#A1A1AA]">
                <span>140 cm</span>
                <span>175 cm</span>
                <span>210 cm</span>
              </div>
            </div>

            {/* Weight Slider */}
            <div>
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider text-[#A1A1AA] mb-2">
                <span>Weight</span>
                <span className="text-[#F4EFE6] font-bold">{weightKg} kg</span>
              </div>
              <input
                type="range"
                min={40}
                max={140}
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                aria-label="Weight in kilograms"
                className="w-full accent-[#FF5A1F] cursor-pointer"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-[#A1A1AA]">
                <span>40 kg</span>
                <span>90 kg</span>
                <span>140 kg</span>
              </div>
            </div>

            {/* Activity Level */}
            <div>
              <label className="block font-mono text-xs uppercase tracking-wider text-[#A1A1AA] mb-2.5">
                Weekly Activity Level
              </label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {ACTIVITY_LEVELS.map((lvl, idx) => (
                  <button
                    key={lvl.label}
                    type="button"
                    onClick={() => setActivityIdx(idx)}
                    className={`rounded-xl border px-3 py-2.5 text-left transition cursor-pointer ${
                      activityIdx === idx
                        ? "border-[#FF5A1F] bg-[#FF5A1F]/15 text-[#F4EFE6]"
                        : "border-white/10 bg-[#09090B]/60 text-[#A1A1AA] hover:border-white/25"
                    }`}
                  >
                    <div className="font-display text-xs font-bold">{lvl.label}</div>
                    <div className="font-mono text-[10px] opacity-80">{lvl.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Live Results Dashboard */}
          <div className="lg:col-span-6 rounded-3xl border border-white/10 bg-[#121216] p-6 sm:p-8 flex flex-col justify-between gap-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#FF5A1F]/40">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-xs uppercase tracking-widest text-[#A1A1AA]">
                    YOUR BODY MASS INDEX
                  </div>
                  <div className="mt-1 flex items-baseline gap-3">
                    <span className={`font-display text-5xl font-extrabold ${categoryColor}`}>
                      {bmi}
                    </span>
                    <span className="font-mono text-xs text-[#A1A1AA]">kg/m²</span>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold ${badgeBg}`}
                >
                  <Activity className="h-3.5 w-3.5" />
                  {category}
                </span>
              </div>

              {/* BMI Spectrum Gauge */}
              <div className="mt-6">
                <div className="relative h-3 w-full overflow-hidden rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 via-60% to-[#FF5A1F]">
                  <div
                    className="absolute top-0 bottom-0 w-1.5 -translate-x-1/2 rounded-full bg-white shadow-[0_0_10px_rgba(0,0,0,0.8)] transition-all duration-300"
                    style={{ left: `${gaugePct}%` }}
                  />
                </div>
                <div className="mt-2 flex justify-between font-mono text-[10px] text-[#A1A1AA]">
                  <span>15 (Low)</span>
                  <span>18.5 – 24.9 (Healthy)</span>
                  <span>25 – 29.9</span>
                  <span>30+</span>
                </div>
              </div>

              {/* Metrics Breakdown */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-[#09090B]/60 p-4">
                  <div className="font-mono text-[10px] uppercase text-[#A1A1AA]">EST. BODY FAT</div>
                  <div className="mt-1 font-display text-2xl font-bold text-[#F4EFE6]">
                    {bodyFat}%
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#09090B]/60 p-4">
                  <div className="font-mono text-[10px] uppercase text-[#A1A1AA]">MAINTENANCE</div>
                  <div className="mt-1 font-display text-2xl font-bold text-[#D99B52]">
                    {tdee} <span className="text-xs font-mono">kcal</span>
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1 rounded-2xl border border-white/10 bg-[#09090B]/60 p-4">
                  <div className="font-mono text-[10px] uppercase text-[#A1A1AA]">
                    FAT LOSS TARGET
                  </div>
                  <div className="mt-1 font-display text-2xl font-bold text-[#FF5A1F]">
                    {Math.max(1200, tdee - 400)} <span className="text-xs font-mono">kcal</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recommendation & CTA */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#FF5A1F]/30 bg-[#09090B]/60 p-5 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#D99B52]">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF5A1F]" />
                  <span>SUGGESTED PROGRAM</span>
                </div>
                <div className="mt-1 font-display text-base font-bold text-[#F4EFE6]">
                  {recommendedProgram}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenTrial()}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#FF5A1F] px-5 py-3 text-xs font-bold text-white shadow-[0_0_20px_rgba(255,90,31,0.35)] transition hover:bg-[#ff6d38] cursor-pointer"
              >
                <Flame className="h-3.5 w-3.5" />
                <span>Book Free InBody Scan</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
