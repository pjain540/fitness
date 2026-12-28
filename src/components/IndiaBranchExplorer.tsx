"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  MapPin,
  Clock,
  Users,
  ArrowUpRight,
  Dumbbell,
  Compass,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import indiaMap from "@svg-maps/india";
import { BRANCHES, Branch, Region } from "@/data/gymData";

interface IndiaBranchExplorerProps {
  onBookBranch: (branchId: string) => void;
}

const REGIONS: Region[] = ["All", "North", "West", "South", "East"];

const BRANCH_STATE_MAP: Record<string, string> = {
  "mumbai-bandra": "mh",
  "pune-koregaonpark": "mh",
  "bengaluru-indiranagar": "ka",
  "delhi-hauzkhas": "dl",
  "kolkata-parkstreet": "wb",
  "hyderabad-jubileehills": "tg",
  "chennai-alwarpet": "tn",
  "jaipur-cscheme": "rj",
};

export default function IndiaBranchExplorer({ onBookBranch }: IndiaBranchExplorerProps) {
  const [selectedRegion, setSelectedRegion] = useState<Region>("All");
  const [selectedBranchId, setSelectedBranchId] = useState<string>(BRANCHES[0].id);
  const [isPaused, setIsPaused] = useState(false);

  const filteredBranches =
    selectedRegion === "All"
      ? BRANCHES
      : BRANCHES.filter((b) => b.region === selectedRegion);

  const activeIndex = Math.max(
    0,
    filteredBranches.findIndex((b) => b.id === selectedBranchId)
  );
  const activeBranch: Branch = filteredBranches[activeIndex] || filteredBranches[0] || BRANCHES[0];

  const handlePrevBranch = () => {
    const prevIdx = (activeIndex - 1 + filteredBranches.length) % filteredBranches.length;
    setSelectedBranchId(filteredBranches[prevIdx].id);
  };

  const handleNextBranch = () => {
    const nextIdx = (activeIndex + 1) % filteredBranches.length;
    setSelectedBranchId(filteredBranches[nextIdx].id);
  };

  useEffect(() => {
    if (isPaused) return;
    const list =
      selectedRegion === "All"
        ? BRANCHES
        : BRANCHES.filter((b) => b.region === selectedRegion);
    if (list.length <= 1) return;

    const timer = setInterval(() => {
      setSelectedBranchId((currId) => {
        const idx = list.findIndex((b) => b.id === currId);
        const nextIdx = idx === -1 ? 0 : (idx + 1) % list.length;
        return list[nextIdx].id;
      });
    }, 2500);

    return () => clearInterval(timer);
  }, [isPaused, selectedRegion]);

  const occupancyPct = Math.round((activeBranch.liveCount / activeBranch.capacity) * 100);

  return (
    <section
      id="clubs"
      className="relative py-20 sm:py-28 border-b border-white/10"
    >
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
              Click any city pin on the India map or slide through branches on the right — both stay
              in sync with live floor occupancy and timings.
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

        {/* Main Grid: India Map + Synced Branch Slider */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Interactive India Map */}
          <div className="relative rounded-3xl border border-white/10 bg-[#121216] p-6 sm:p-8 lg:col-span-5 flex flex-col justify-between overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#FF5A1F]/50 hover:shadow-[0_18px_40px_-15px_rgba(255,90,31,0.22)]">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-[#A1A1AA]">
                INDIA BRANCH LOCATOR
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                ALL GYMS OPEN
              </span>
            </div>

            <div className="relative my-3 flex items-center justify-center">
              <svg
                viewBox={indiaMap.viewBox}
                className="w-full max-w-[360px] h-auto"
                role="img"
                aria-label="Interactive map of IronCore Gym branches across India"
              >
                <defs>
                  <radialGradient id="indiaGlow" cx="45%" cy="55%" r="50%">
                    <stop offset="0%" stopColor="#FF5A1F" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#121216" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <circle cx="280" cy="360" r="270" fill="url(#indiaGlow)" />

                {/* Real Cartographic India States */}
                {indiaMap.locations.map((loc: { id: string; name: string; path: string }) => {
                  const isActiveState = BRANCH_STATE_MAP[activeBranch.id] === loc.id;
                  return (
                    <path
                      key={loc.id}
                      d={loc.path}
                      fill={isActiveState ? "var(--map-state-active)" : "var(--map-state-fill)"}
                      stroke={isActiveState ? "rgba(255,90,31,0.65)" : "var(--map-state-stroke)"}
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                      className="transition-colors duration-300"
                    />
                  );
                })}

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
                      stroke="rgba(255,90,31,0.3)"
                      strokeWidth="1.4"
                      strokeDasharray="5 6"
                    />
                  );
                })}

                {/* City Pins with collision-free labels */}
                {filteredBranches.map((branch) => {
                  const isActive = branch.id === activeBranch.id;
                  const alignLeft =
                    branch.id === "mumbai-bandra" ||
                    branch.id === "bengaluru-indiranagar" ||
                    branch.id === "jaipur-cscheme";
                  const dx = alignLeft ? -14 : 14;
                  const dy = branch.id === "pune-koregaonpark" ? 16 : 5;

                  return (
                    <g
                      key={branch.id}
                      onClick={() => setSelectedBranchId(branch.id)}
                      className="cursor-pointer"
                    >
                      {isActive && (
                        <>
                          <circle
                            cx={branch.mapX}
                            cy={branch.mapY}
                            r="22"
                            fill="rgba(255,90,31,0.2)"
                            stroke="#FF5A1F"
                            strokeWidth="2"
                          />
                          <circle
                            cx={branch.mapX}
                            cy={branch.mapY}
                            r="32"
                            fill="none"
                            stroke="#FF5A1F"
                            strokeWidth="1.4"
                            opacity="0.35"
                          />
                        </>
                      )}
                      <circle
                        cx={branch.mapX}
                        cy={branch.mapY}
                        r={isActive ? 9 : 6}
                        fill={isActive ? "#FF5A1F" : "#D99B52"}
                        stroke="#09090B"
                        strokeWidth="2.5"
                      />
                      <text
                        x={branch.mapX + dx}
                        y={branch.mapY + dy}
                        textAnchor={alignLeft ? "end" : "start"}
                        fill={isActive ? "var(--map-pin-active-text)" : "var(--map-pin-text)"}
                        fontSize={isActive ? "17" : "14"}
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

          {/* Right: Synced Branch Slider Card */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#121216] overflow-hidden flex flex-col transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#FF5A1F]/50 hover:shadow-[0_18px_40px_-15px_rgba(255,90,31,0.22)]"
          >
            <div className="keep-dark-text relative h-64 sm:h-72 w-full">
              <Image
                src={activeBranch.image}
                alt={`${activeBranch.city} ${activeBranch.neighborhood} gym`}
                fill
                className="object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-[#121216]/35 to-transparent" />

              {/* Top Badges + Slider Arrows */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#09090B]/85 px-3 py-1 font-mono text-xs font-semibold text-[#FF5A1F] backdrop-blur-md border border-white/10">
                    {activeBranch.code}
                  </span>
                  <span className="rounded-full bg-[#09090B]/85 px-3 py-1 font-mono text-xs text-[#F4EFE6] backdrop-blur-md border border-white/10">
                    {activeBranch.region} India • {activeBranch.sqft}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevBranch}
                    aria-label="Previous branch"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#09090B]/80 text-[#F4EFE6] backdrop-blur-md transition hover:border-[#FF5A1F] hover:text-[#FF5A1F] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextBranch}
                    aria-label="Next branch"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#09090B]/80 text-[#F4EFE6] backdrop-blur-md transition hover:border-[#FF5A1F] hover:text-[#FF5A1F] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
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
                <div className="rounded-2xl border border-white/5 bg-[#09090B]/60 p-4 transition-all duration-300 hover:border-white/15">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#A1A1AA]">
                    <MapPin className="h-3.5 w-3.5 text-[#FF5A1F]" />
                    <span>GYM ADDRESS</span>
                  </div>
                  <p className="mt-2 text-sm text-[#F4EFE6] leading-snug">
                    {activeBranch.address}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/5 bg-[#09090B]/60 p-4 transition-all duration-300 hover:border-white/15">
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

              {/* Synced Slider Dots + Action Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    {filteredBranches.map((branch) => {
                      const isDotActive = branch.id === activeBranch.id;
                      return (
                        <button
                          key={`dot-${branch.id}`}
                          type="button"
                          onClick={() => setSelectedBranchId(branch.id)}
                          aria-label={`Select ${branch.city}`}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            isDotActive
                              ? "w-7 bg-[#FF5A1F] shadow-[0_0_12px_rgba(255,90,31,0.6)]"
                              : "w-2 bg-white/20 hover:bg-white/45"
                          }`}
                        />
                      );
                    })}
                  </div>
                  <span className="font-mono text-xs text-[#A1A1AA]">
                    {String(activeIndex + 1).padStart(2, "0")}/
                    {String(filteredBranches.length).padStart(2, "0")}
                  </span>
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
