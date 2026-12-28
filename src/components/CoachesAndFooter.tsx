"use client";

import React from "react";
import { Award, Dumbbell, ArrowUpRight, Phone, Mail, ChevronRight } from "lucide-react";
import { BRANCHES, GYM_PROGRAMS, TRAINERS } from "@/data/gymData";

interface CoachesAndFooterProps {
  onOpenTrial: (branchId?: string) => void;
  onSelectProgram: (programId: string) => void;
}

export default function CoachesAndFooter({
  onOpenTrial,
  onSelectProgram,
}: CoachesAndFooterProps) {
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

      {/* Clean Multi-Column Footer */}
      <footer className="bg-[#09090B] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Col 1: Brand, text, email & contact */}
            <div className="lg:col-span-3 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF5A1F] text-white">
                  <Dumbbell className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-lg font-extrabold text-[#F4EFE6]">
                    IRONCORE GYM
                  </div>
                  <div className="font-mono text-[10px] tracking-[0.2em] text-[#A1A1AA]">
                    INDIA
                  </div>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[#A1A1AA]">
                Pan-India strength, conditioning, and recovery gyms across 8 major cities.
              </p>
              <div className="space-y-2 pt-1 text-sm text-[#D4D4D8]">
                <a
                  href="mailto:support@ironcoregym.in"
                  className="flex items-center gap-2 transition hover:text-[#FF5A1F]"
                >
                  <Mail className="h-4 w-4 text-[#FF5A1F]" />
                  <span>support@ironcoregym.in</span>
                </a>
                <a
                  href="tel:+9118002024766"
                  className="flex items-center gap-2 transition hover:text-[#FF5A1F]"
                >
                  <Phone className="h-4 w-4 text-[#FF5A1F]" />
                  <span>+91 1800 202 4766</span>
                </a>
              </div>
            </div>

            {/* Col 2: Branches */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-base font-bold text-[#F4EFE6]">Our Branches</h3>
              <div className="mt-2 mb-4 h-0.5 w-8 bg-[#FF5A1F]" />
              <ul className="space-y-2.5 text-sm text-[#A1A1AA]">
                {BRANCHES.map((b) => (
                  <li key={b.id}>
                    <button
                      type="button"
                      onClick={() => onOpenTrial(b.id)}
                      className="inline-flex items-center gap-1.5 text-left transition hover:text-[#F4EFE6] cursor-pointer"
                    >
                      <ChevronRight className="h-3.5 w-3.5 text-[#FF5A1F]" />
                      <span>
                        {b.city} — {b.neighborhood}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Programs */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-base font-bold text-[#F4EFE6]">Programs</h3>
              <div className="mt-2 mb-4 h-0.5 w-8 bg-[#FF5A1F]" />
              <ul className="space-y-2.5 text-sm text-[#A1A1AA]">
                {GYM_PROGRAMS.map((prog) => (
                  <li key={prog.id}>
                    <a
                      href="#programs"
                      onClick={() => onSelectProgram(prog.id)}
                      className="inline-flex items-center gap-1.5 transition hover:text-[#F4EFE6]"
                    >
                      <ChevronRight className="h-3.5 w-3.5 text-[#FF5A1F]" />
                      <span>{prog.name}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#membership"
                    className="inline-flex items-center gap-1.5 transition hover:text-[#F4EFE6]"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#FF5A1F]" />
                    <span>All-India Gym Pass</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 4: Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-base font-bold text-[#F4EFE6]">Explore</h3>
              <div className="mt-2 mb-4 h-0.5 w-8 bg-[#FF5A1F]" />
              <ul className="space-y-2.5 text-sm text-[#A1A1AA]">
                {[
                  { label: "Branch Map", href: "#clubs" },
                  { label: "Club Gallery", href: "#gallery" },
                  { label: "Memberships", href: "#membership" },
                  { label: "Testimonials", href: "#testimonials" },
                  { label: "FAQ", href: "#faq" },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-1.5 transition hover:text-[#F4EFE6]"
                    >
                      <ChevronRight className="h-3.5 w-3.5 text-[#FF5A1F]" />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 5: Connect + Social Icons */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-base font-bold text-[#F4EFE6]">Connect</h3>
              <div className="mt-2 mb-4 h-0.5 w-8 bg-[#FF5A1F]" />
              <ul className="space-y-2.5 text-sm text-[#A1A1AA]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenTrial()}
                    className="inline-flex items-center gap-1.5 transition hover:text-[#F4EFE6] cursor-pointer"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#FF5A1F]" />
                    <span>Book Free Trial</span>
                  </button>
                </li>
                <li>
                  <a
                    href="#trainers"
                    className="inline-flex items-center gap-1.5 transition hover:text-[#F4EFE6]"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#FF5A1F]" />
                    <span>Our Team</span>
                  </a>
                </li>
              </ul>

              {/* Social Icons */}
              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href="#clubs"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#D4D4D8] transition hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.5-1.5h1.7V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z" />
                  </svg>
                </a>
                <a
                  href="#clubs"
                  aria-label="X Twitter"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#D4D4D8] transition hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d="M18.9 3H21l-6.5 7.4L22 21h-5.9l-4.6-6-5.3 6H4.1l6.9-7.9L3.8 3H9.8l4.2 5.5L18.9 3zm-1 16.2h1.6L8.9 4.7H7.2l10.7 14.5z" />
                  </svg>
                </a>
                <a
                  href="#clubs"
                  aria-label="YouTube"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#D4D4D8] transition hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8L15.4 12 10 15.2z" />
                  </svg>
                </a>
                <a
                  href="#clubs"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#D4D4D8] transition hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm4.5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5zm5.25-3.25a1.25 1.25 0 1 1-1.25 1.25 1.25 1.25 0 0 1 1.25-1.25z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A1A1AA] sm:flex-row">
            <div>© 2026 IronCore Gym Pvt. Ltd. All rights reserved in India.</div>
            <div className="font-mono">Pan-India Domestic Gym Network</div>
          </div>
        </div>
      </footer>
    </>
  );
}
