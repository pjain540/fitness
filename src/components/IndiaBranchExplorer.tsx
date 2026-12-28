"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MapPin, Clock, Users, ArrowUpRight, Dumbbell, Compass } from "lucide-react";
import { BRANCHES, Branch, Region } from "@/data/gymData";

interface IndiaBranchExplorerProps {
  onBookBranch: (branchId: string) => void;
}

const REGIONS: Region[] = ["All", "North", "West", "South", "East"];

// Mathematically projected India border path (lon 68.1E-97.4E, lat 6.7N-37.1N -> 400x440)
const INDIA_OUTLINE_PATH =
  "M 104 21 L 144 41 L 159 67 L 153 98 L 184 111 L 227 146 L 276 142 L 292 156 L 349 125 L 384 140 L 356 186 L 331 219 L 313 192 L 272 163 L 279 223 L 256 241 L 212 275 L 184 300 L 175 336 L 163 386 L 141 402 L 125 377 L 107 339 L 95 306 L 83 258 L 83 229 L 75 223 L 43 224 L 36 215 L 26 196 L 51 154 L 95 116 L 107 92 L 107 77 L 95 54 Z";

export default function IndiaBranchExplorer({ onBookBranch }: IndiaBranchExplorerProps) {
  const [selectedRegion, setSelectedRegion] = useState<Region>("All");
  const [selectedBranchId, setSelectedBranchId] = useState<string>(BRANCHES[0].id);

  const filteredBranches =
    selectedRegion === "All"
      ? BRANCHES
      : BRANCHES.filter((b) => b.region === selectedRegion);

  const activeBranch: Branch =
    BRANCHES.find((b) => b.id === selectedBranchId) || filteredBranches[0] || BRANCHES[0];

  const occupancyPct = Math.round((activeBranch.liveCount / activeBranch.capacity) * 100);

  return (
    <section id="clubs" className="relative py-20 sm:py-28 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
              <Compass className="h-4 w-4" />
              <span>PAN-INDIA GYM NETWORK</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F4EFE6] sm:text-5xl">
              8 Cities. One Gym Standard.
            </h2>
            <p className="mt-3 max-w-xl text-base text-[#A1A1AA]">
              Click any city pin on the India map or filter by region to check live gym floor
              occupancy, equipment zones, and opening hours.
            </p>
          </div>

          {/* Region Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {REGIONS.map((region) => {
              const active = selectedRegion === region;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => {
                    setSelectedRegion(region);
                    const firstMatch =
                      region === "All"
                        ? BRANCHES[0]
                        : BRANCHES.find((b) => b.region === region);
                    if (firstMatch) setSelectedBranchId(firstMatch.id);
                  }}
                  className={`rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition cursor-pointer ${
                    active
                      ? "bg-[#FF5A1F] text-white shadow-[0_0_20px_rgba(255,90,31,0.35)]"
                      : "border border-white/10 bg-[#121216] text-[#A1A1AA] hover:border-white/25 hover:text-[#F4EFE6]"
                  }`}
                >
                  {region === "All" ? `All India (${BRANCHES.length})` : region}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Grid: India Map + Spotlight Card */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Interactive Geographically Projected India Map */}
          <div className="relative rounded-3xl border border-white/10 bg-[#121216] p-6 sm:p-8 lg:col-span-5 flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-[#A1A1AA]">
                INDIA BRANCH LOCATOR
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                ALL GYMS OPEN
              </span>
            </div>

            <div className="relative my-4 flex items-center justify-center">
              <svg
                viewBox="0 0 400 430"
                className="w-full max-w-[360px] h-auto"
                role="img"
                aria-label="Interactive map of IronCore Gym branches across India"
              >
                <defs>
                  <radialGradient id="indiaGlow" cx="45%" cy="55%" r="50%">
                    <stop offset="0%" stopColor="#FF5A1F" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#121216" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Subtle lat/lon grid */}
                <g stroke="rgba(255,255,255,0.04)" strokeWidth="1">
                  <line x1="20" y1="110" x2="380" y2="110" />
                  <line x1="20" y1="210" x2="380" y2="210" />
                  <line x1="20" y1="310" x2="380" y2="310" />
                  <line x1="120" y1="20" x2="120" y2="410" />
                  <line x1="220" y1="20" x2="220" y2="410" />
                  <line x1="320" y1="20" x2="320" y2="410" />
                </g>

                <circle cx="170" cy="230" r="185" fill="url(#indiaGlow)" />

                {/* Projected India Outline */}
                <path
                  d={INDIA_OUTLINE_PATH}
                  fill="#1A1A22"
                  stroke="rgba(244,239,230,0.22)"
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                />

                {/* Network lines from active branch */}
                {filteredBranches.map((branch) => {
                  if (branch.id === activeBranch.id) return null;
                  return (
                    <line
                      key={`line-${branch.id}`}
                      x1={activeBranch.mapX}
                      y1={activeBranch.mapY}
                      x2={branch.mapX}
                      y2={branch.mapY}
                      stroke="rgba(255,90,31,0.25)"
                      strokeWidth="1"
                      strokeDasharray="3 4"
                    />
                  );
                })}

                {/* City Pins */}
                {filteredBranches.map((branch) => {
                  const isActive = branch.id === activeBranch.id;
                  const labelOffsetX = branch.id === "pune-koregaonpark" ? 10 : branch.id === "mumbai-bandra" ? -52 : 10;
                  const labelOffsetY = branch.id === "pune-koregaonpark" ? 11 : 4;
                  return (
                    <g
                      key={branch.id}
                      onClick={() => setSelectedBranchId(branch.id)}
                      className="cursor-pointer"
                    >
                      {isActive && (
                        <circle
                          cx={branch.mapX}
                          cy={branch.mapY}
                          r="15"
                          fill="rgba(255,90,31,0.16)"
                          stroke="#FF5A1F"
                          strokeWidth="1.5"
                        />
                      )}
                      <circle
                        cx={branch.mapX}
                        cy={branch.mapY}
                        r={isActive ? 6.5 : 4.5}
                        fill={isActive ? "#FF5A1F" : "#D99B52"}
                        stroke="#09090B"
                        strokeWidth="2"
                      />
                      <text
                        x={branch.mapX + labelOffsetX}
                        y={branch.mapY + labelOffsetY}
                        fill={isActive ? "#F4EFE6" : "#A1A1AA"}
                        fontSize={isActive ? "11" : "9.5"}
                        fontFamily="monospace"
                        fontWeight={isActive ? "700" : "500"}
                      >
                        {branch.city}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Quick City Chips */}
            <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
              {filteredBranches.map((branch) => {
                const isActive = branch.id === activeBranch.id;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => setSelectedBranchId(branch.id)}
                    className={`rounded-lg px-2.5 py-1.5 font-mono text-[11px] transition cursor-pointer ${
                      isActive
                        ? "bg-[#FF5A1F]/20 text-[#FF8A5B] border border-[#FF5A1F]/50"
                        : "bg-white/5 text-[#A1A1AA] border border-transparent hover:text-[#F4EFE6]"
                    }`}
                  >
                    {branch.code} • {branch.city}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Branch Spotlight */}
          <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#121216] overflow-hidden flex flex-col">
            <div className="relative h-64 sm:h-72 w-full">
              <Image
                src={activeBranch.image}
                alt={`${activeBranch.city} ${activeBranch.neighborhood} gym`}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-[#121216]/35 to-transparent" />

              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="rounded-full bg-[#09090B]/85 px-3 py-1 font-mono text-xs font-semibold text-[#FF5A1F] backdrop-blur-md border border-white/10">
                  {activeBranch.code}
                </span>
                <span className="rounded-full bg-[#09090B]/85 px-3 py-1 font-mono text-xs text-[#F4EFE6] backdrop-blur-md border border-white/10">
                  {activeBranch.region} India • {activeBranch.sqft}
                </span>
              </div>

              <div className="absolute bottom-4 left-6 right-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-[#F4EFE6] sm:text-3xl">
                    {activeBranch.city} — {activeBranch.neighborhood}
                  </h3>
                  <p className="mt-1 text-sm text-[#D4D4D8]">{activeBranch.highlight}</p>
                </div>
                <div className="font-mono text-right shrink-0">
                  <div className="text-xs text-[#A1A1AA]">MEMBERSHIP FROM</div>
                  <div className="text-xl font-bold text-[#D99B52]">
                    ₹{activeBranch.monthlyPrice.toLocaleString("en-IN")}/mo
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
              {/* Details Grid */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/5 bg-[#09090B]/60 p-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#A1A1AA]">
                    <MapPin className="h-3.5 w-3.5 text-[#FF5A1F]" />
                    <span>GYM ADDRESS</span>
                  </div>
                  <p className="mt-2 text-sm text-[#F4EFE6] leading-snug">
                    {activeBranch.address}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/5 bg-[#09090B]/60 p-4">
                  <div className="flex items-center justify-between font-mono text-xs text-[#A1A1AA]">
                    <span className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-[#FF5A1F]" />
                      <span>GYM HOURS</span>
                    </span>
                    <span className="flex items-center gap-1 text-emerald-400">
                      <Users className="h-3.5 w-3.5" />
                      {activeBranch.liveCount}/{activeBranch.capacity} on floor
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-[#F4EFE6]">{activeBranch.timings}</p>
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#D99B52] transition-all duration-500"
                      style={{ width: `${occupancyPct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Zones */}
              <div>
                <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                  <Dumbbell className="h-3.5 w-3.5 text-[#D99B52]" />
                  <span>Equipment &amp; Floor Zones</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeBranch.zones.map((zone) => (
                    <span
                      key={zone}
                      className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#F4EFE6]"
                    >
                      {zone}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="font-mono text-xs text-[#A1A1AA]">
                  FRONT DESK: <span className="text-[#F4EFE6]">{activeBranch.phone}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onBookBranch(activeBranch.id)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,90,31,0.35)] transition hover:bg-[#ff6d38] cursor-pointer"
                >
                  <span>Book Free Trial in {activeBranch.city}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
