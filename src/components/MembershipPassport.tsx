"use client";

import React, { useState } from "react";
import { Check, Plane, Sparkles, ArrowRight } from "lucide-react";
import { BRANCHES } from "@/data/gymData";

interface MembershipPassportProps {
  onOpenTrial: (branchId?: string) => void;
}

export default function MembershipPassport({ onOpenTrial }: MembershipPassportProps) {
  const [annual, setAnnual] = useState(true);
  const [homeBranchId, setHomeBranchId] = useState(BRANCHES[0].id);

  const homeBranch = BRANCHES.find((b) => b.id === homeBranchId) || BRANCHES[0];
  const discount = annual ? 0.8 : 1;

  const localPrice = Math.round(homeBranch.monthlyPrice * discount);
  const allIndiaPrice = Math.round(5999 * discount);
  const ptBlackPrice = Math.round(10999 * discount);

  return (
    <section id="membership" className="py-20 sm:py-28 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
              <Plane className="h-4 w-4" />
              <span>GYM MEMBERSHIPS &amp; ALL-INDIA PASS</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F4EFE6] sm:text-5xl">
              One Home Gym. Or All 8.
            </h2>
            <p className="mt-3 max-w-xl text-base text-[#A1A1AA]">
              Choose a single-branch gym membership or upgrade to the All-India Gym Pass to work
              out across any IronCore branch when you travel. GST invoice included.
            </p>
          </div>

          {/* Controls: Home City + Annual Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={homeBranchId}
              onChange={(e) => setHomeBranchId(e.target.value)}
              aria-label="Select home branch"
              className="rounded-full border border-white/15 bg-[#121216] px-4 py-2.5 font-mono text-xs text-[#F4EFE6] outline-none focus:border-[#FF5A1F]"
            >
              {BRANCHES.map((b) => (
                <option key={b.id} value={b.id}>
                  Home Gym: {b.city} ({b.code})
                </option>
              ))}
            </select>

            <div className="inline-flex items-center rounded-full border border-white/15 bg-[#121216] p-1">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs transition cursor-pointer ${
                  !annual ? "bg-white/10 text-[#F4EFE6]" : "text-[#A1A1AA]"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs transition cursor-pointer ${
                  annual ? "bg-[#FF5A1F] text-white" : "text-[#A1A1AA]"
                }`}
              >
                Annual (-20%)
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Tier 1: Single Branch */}
          <div className="rounded-3xl border border-white/10 bg-[#121216] p-8 flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#FF5A1F]/40 hover:shadow-[0_18px_40px_-15px_rgba(255,90,31,0.18)]">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#A1A1AA]">
                SINGLE BRANCH ACCESS
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F4EFE6]">
                {homeBranch.city} Local
              </h3>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                Unlimited gym floor, free weights, cardio deck &amp; group classes at{" "}
                {homeBranch.neighborhood} ({homeBranch.code}).
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-extrabold text-[#F4EFE6]">
                  ₹{localPrice.toLocaleString("en-IN")}
                </span>
                <span className="font-mono text-xs text-[#A1A1AA]">/ month</span>
              </div>

              <ul className="mt-7 space-y-3 text-sm text-[#D4D4D8]">
                {[
                  `Full access to ${homeBranch.city} gym`,
                  "Unlimited Strength & HIIT group classes",
                  "Quarterly InBody body-composition scan",
                  "Locker, shower & steam room access",
                ].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FF5A1F] mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onOpenTrial(homeBranch.id)}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-[#F4EFE6] transition hover:bg-white/10 cursor-pointer"
            >
              <span>Try {homeBranch.city} Free</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Tier 2: All-India Gym Pass (Featured) */}
          <div className="relative rounded-3xl border border-[#FF5A1F]/60 bg-gradient-to-b from-[#1B1412] to-[#121216] p-8 flex flex-col justify-between shadow-[0_0_50px_rgba(255,90,31,0.14)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#FF5A1F] hover:shadow-[0_22px_50px_-12px_rgba(255,90,31,0.3)]">
            <div className="absolute -top-3.5 right-6 inline-flex items-center gap-1.5 rounded-full bg-[#FF5A1F] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
              <Sparkles className="h-3 w-3" />
              <span>MOST POPULAR</span>
            </div>

            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#FF8A5B]">
                MULTI-BRANCH ROAMING
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F4EFE6]">
                All-India Gym Pass
              </h3>
              <p className="mt-2 text-sm text-[#D4D4D8]">
                Seamless biometric check-in at all 8 IronCore gyms across Mumbai, Bengaluru, Delhi,
                Kolkata, Hyderabad, Pune, Chennai &amp; Jaipur.
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-extrabold text-[#F4EFE6]">
                  ₹{allIndiaPrice.toLocaleString("en-IN")}
                </span>
                <span className="font-mono text-xs text-[#A1A1AA]">/ month</span>
              </div>

              <ul className="mt-7 space-y-3 text-sm text-[#F4EFE6]">
                {[
                  "Unlimited access to all 8 Indian branches",
                  "4x Ice Bath & Infrared Sauna sessions/mo",
                  "2x Guest Passes per month anywhere in India",
                  "Priority group class booking (7 days ahead)",
                  "14-day travel freeze protection",
                ].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#FF5A1F] mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onOpenTrial(homeBranch.id)}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5A1F] px-6 py-3.5 text-sm font-bold text-white shadow-[0_0_24px_rgba(255,90,31,0.4)] transition hover:bg-[#ff6d38] cursor-pointer"
            >
              <span>Claim All-India Trial Pass</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Tier 3: IronCore Pro + PT */}
          <div className="rounded-3xl border border-[#D99B52]/30 bg-[#121216] p-8 flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#D99B52]/70 hover:shadow-[0_18px_40px_-15px_rgba(217,155,82,0.22)]">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#D99B52]">
                PERSONAL TRAINING + RECOVERY
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F4EFE6]">
                IronCore Pro + PT
              </h3>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                For members wanting dedicated 1-on-1 personal training, custom diet plans, and
                unlimited recovery suite access.
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-extrabold text-[#D99B52]">
                  ₹{ptBlackPrice.toLocaleString("en-IN")}
                </span>
                <span className="font-mono text-xs text-[#A1A1AA]">/ month</span>
              </div>

              <ul className="mt-7 space-y-3 text-sm text-[#D4D4D8]">
                {[
                  "Everything in All-India Gym Pass",
                  "4x 1-on-1 Personal Training sessions/mo",
                  "Custom Indian-diet macro & meal plan",
                  "Unlimited Ice Bath, Steam & Sauna access",
                  "Dedicated private locker & laundry service",
                ].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#D99B52] mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onOpenTrial(homeBranch.id)}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D99B52]/40 bg-[#D99B52]/10 px-6 py-3.5 text-sm font-semibold text-[#D99B52] transition hover:bg-[#D99B52]/20 cursor-pointer"
            >
              <span>Book PT Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
