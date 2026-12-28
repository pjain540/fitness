"use client";

import React, { useState } from "react";
import { HelpCircle, Plus, Minus } from "lucide-react";
import { FAQS } from "@/data/gymData";

export default function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  return (
    <section id="faq" className="py-20 sm:py-28 border-b border-white/10 bg-[#09090B]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
            <HelpCircle className="h-4 w-4" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F4EFE6] sm:text-5xl">
            Got Questions? We&apos;ve Got Answers.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[#A1A1AA]">
            Everything you need to know about pan-India branch access, free trials, personal
            training, and corporate GST billing.
          </p>
        </div>

        <div className="mt-12 space-y-3.5">
          {FAQS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-[#FF5A1F]/55 bg-[#16161C] shadow-[0_12px_30px_-12px_rgba(255,90,31,0.2)]"
                    : "border-white/10 bg-[#121216] hover:-translate-y-0.5 hover:border-white/25"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`font-mono text-xs font-semibold transition-colors ${
                        isOpen ? "text-[#FF5A1F]" : "text-[#A1A1AA]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-display text-base font-bold sm:text-lg transition-colors ${
                        isOpen ? "text-[#FFFFFF]" : "text-[#F4EFE6]"
                      }`}
                    >
                      {item.question}
                    </span>
                  </div>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                      isOpen
                        ? "border-[#FF5A1F] bg-[#FF5A1F] text-white"
                        : "border-white/15 bg-white/5 text-[#A1A1AA]"
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-white/10 bg-[#0B0B0E] px-6 py-5">
                    <div className="border-l-2 border-[#FF5A1F]/70 pl-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                      {item.answer}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
