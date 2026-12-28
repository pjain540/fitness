"use client";

import React from "react";
import { Award, Dumbbell, MapPin, ArrowUpRight } from "lucide-react";
import { BRANCHES, TRAINERS } from "@/data/gymData";

interface CoachesAndFooterProps {
  onOpenTrial: (branchId?: string) => void;
}

export default function CoachesAndFooter({ onOpenTrial }: CoachesAndFooterProps) {
  return (
    <>
      {/* Trainers Section */}
      <section id="trainers" className="py-20 sm:py-28 border-b border-white/10 bg-[#0C0C0F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#D99B52]">
                <Award className="h-4 w-4 text-[#FF5A1F]" />
                <span>CERTIFIED GYM TRAINERS</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F4EFE6] sm:text-5xl">
                Coached by India&apos;s Best.
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#A1A1AA]">
              Every IronCore gym floor is staffed with certified strength trainers, physiotherapists,
              and transformation specialists.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TRAINERS.map((trainer) => (
              <div
                key={trainer.id}
                className="rounded-3xl border border-white/10 bg-[#121216] p-7 flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#FF5A1F]/50 hover:shadow-[0_18px_40px_-15px_rgba(255,90,31,0.22)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#FF5A1F]/15 px-3 py-1 font-mono text-[11px] text-[#FF8A5B]">
                      {trainer.branchCity}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-[#F4EFE6]">
                    {trainer.name}
                  </h3>
                  <div className="mt-1 text-sm font-medium text-[#D99B52]">{trainer.role}</div>
                  <div className="mt-2 font-mono text-xs text-[#A1A1AA]">{trainer.credentials}</div>
                  <p className="mt-5 border-l-2 border-[#FF5A1F] pl-4 text-sm italic leading-relaxed text-[#D4D4D8]">
                    &ldquo;{trainer.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 font-mono text-xs text-[#A1A1AA]">
                  SPECIALTY: <span className="text-[#F4EFE6]">{trainer.specialty}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-16 sm:py-24 border-b border-white/10 relative overflow-hidden">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#F4EFE6] sm:text-5xl">
            Hit Your First Workout This Week.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-[#A1A1AA]">
            Book a complimentary 1-day gym trial at any of our 8 Indian branches — includes full
            equipment access, a trainer intro, and steam/sauna.
          </p>
          <button
            type="button"
            onClick={() => onOpenTrial()}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] px-8 py-4 text-sm font-bold text-white shadow-[0_0_32px_rgba(255,90,31,0.45)] transition hover:bg-[#ff6d38] cursor-pointer"
          >
            <span>Book Your Free Gym Trial</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#09090B] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF5A1F] text-white">
                  <Dumbbell className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-lg font-extrabold text-[#F4EFE6]">
                    IRONCORE GYM
                  </div>
                  <div className="font-mono text-[10px] tracking-[0.2em] text-[#A1A1AA]">
                    SERIOUS IRON • ALL INDIA
                  </div>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm text-[#A1A1AA] leading-relaxed">
                Homegrown Indian multi-branch gym network operating 8 flagship strength, cardio,
                and recovery clubs across India.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="font-mono text-xs uppercase tracking-widest text-[#D99B52] mb-4">
                ALL 8 DOMESTIC GYM BRANCHES
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {BRANCHES.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => onOpenTrial(b.id)}
                    className="group text-left rounded-xl border border-white/10 bg-[#121216] p-3 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#FF5A1F]/50 hover:shadow-[0_10px_24px_-10px_rgba(255,90,31,0.22)] cursor-pointer"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#FF5A1F]">
                      <span>{b.code}</span>
                      <MapPin className="h-3 w-3 opacity-60 group-hover:opacity-100" />
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#F4EFE6]">{b.city}</div>
                    <div className="text-xs text-[#A1A1AA] truncate">{b.neighborhood}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A1A1AA] sm:flex-row">
            <div>© 2026 IronCore Gym Pvt. Ltd. All rights reserved in India.</div>
            <div className="font-mono">GSTIN Registered • Pan-India Domestic Gym Network</div>
          </div>
        </div>
      </footer>
    </>
  );
}
