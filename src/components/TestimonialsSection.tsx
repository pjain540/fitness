"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Star, Quote, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/data/gymData";

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = TESTIMONIALS.length;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 2500);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  // Show 2 visible cards on desktop (current + next), 1 on mobile
  const activeItem = TESTIMONIALS[currentIndex];
  const nextItem = TESTIMONIALS[(currentIndex + 1) % total];

  return (
    <section
      id="testimonials"
      className="py-20 sm:py-28 border-b border-white/10 bg-[#09090B]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Controls */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
              <Star className="h-4 w-4 fill-current" />
              <span>MEMBER STORIES ACROSS INDIA</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F4EFE6] sm:text-5xl">
              Real Results. Every City.
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3 rounded-full border border-white/10 bg-[#121216] px-4 py-2 font-mono text-xs text-[#D99B52]">
              <span>4.9 / 5.0</span>
              <span className="text-[#A1A1AA]">•</span>
              <span className="text-[#F4EFE6]">12,400+ Members</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#121216] text-[#F4EFE6] transition hover:border-[#FF5A1F] hover:text-[#FF5A1F] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#121216] text-[#F4EFE6] transition hover:border-[#FF5A1F] hover:text-[#FF5A1F] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Slider Viewport */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {[activeItem, nextItem].map((item, idx) => (
            <div
              key={`${item.id}-${currentIndex}-${idx}`}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className={`relative rounded-3xl border border-white/10 bg-[#121216] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#FF5A1F]/50 hover:shadow-[0_18px_40px_-15px_rgba(255,90,31,0.22)] ${
                idx === 1 ? "hidden md:flex" : "flex"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1 text-[#FF5A1F]">
                    {Array.from({ length: item.rating }).map((_, starIdx) => (
                      <Star key={starIdx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 font-mono text-xs text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {item.resultBadge}
                  </span>
                </div>

                <div className="mt-5 relative">
                  <Quote className="h-6 w-6 text-[#FF5A1F]/30 mb-2" />
                  <p className="text-base leading-relaxed text-[#E4E4E7]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                <div className="flex items-center gap-3">
                  <div
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#FF5A1F]/40 bg-gradient-to-br from-[#FF5A1F]/25 to-[#D99B52]/15 font-display text-sm font-bold text-[#F4EFE6]"
                  >
                    {getInitials(item.name)}
                  </div>
                  <div>
                    <div className="font-display text-base font-bold text-[#F4EFE6]">
                      {item.name}
                    </div>
                    <div className="font-mono text-xs text-[#A1A1AA]">{item.membership}</div>
                  </div>
                </div>
                <span className="rounded-full border border-white/10 bg-[#09090B] px-3 py-1 font-mono text-xs text-[#D99B52]">
                  {item.city}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots + Counter */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((t, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    active ? "w-8 bg-[#FF5A1F]" : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              );
            })}
          </div>
          <div className="font-mono text-xs text-[#A1A1AA]">
            <span className="text-[#F4EFE6] font-semibold">
              {String(currentIndex + 1).padStart(2, "0")}
            </span>{" "}
            / {String(total).padStart(2, "0")}
          </div>
        </div>
      </div>
    </section>
  );
}
