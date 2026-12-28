"use client";

import React from "react";
import Image from "next/image";
import { Camera } from "lucide-react";

const GALLERY_ITEMS = [
  {
    src: "/images/hero-mumbai.jpg",
    city: "Mumbai • MUM-01",
    caption: "Bandra West Olympic Lifting & Skyline Floor",
  },
  {
    src: "/images/studio-bengaluru.jpg",
    city: "Bengaluru • BLR-01",
    caption: "Indiranagar Hypertrophy & Mobility Loft",
  },
  {
    src: "/images/mudgar-training.jpg",
    city: "New Delhi • DEL-01",
    caption: "Hauz Khas Functional Turf & Kettlebell Zone",
  },
  {
    src: "/images/hero-mumbai.jpg",
    city: "Hyderabad • HYD-01",
    caption: "Jubilee Hills Barbell & Conditioning Bay",
  },
  {
    src: "/images/studio-bengaluru.jpg",
    city: "Chennai • MAA-01",
    caption: "Alwarpet Strength & Recovery Sanctuary",
  },
  {
    src: "/images/mudgar-training.jpg",
    city: "Pune • PNQ-01",
    caption: "Koregaon Park Open-Air Turf & Rig",
  },
];

export default function GalleryMarqueeSection() {
  return (
    <section
      id="gallery"
      className="scroll-mt-20 py-16 sm:py-24 border-b border-white/10 bg-[#0C0C0F] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#FF5A1F]">
            <Camera className="h-4 w-4" />
            <span>INSIDE OUR INDIAN CLUBS</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F4EFE6] sm:text-4xl">
            Built for Serious Training.
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#A1A1AA]">
          A continuous look inside our gym floors, turf lanes, and recovery suites across India.
        </p>
      </div>

      {/* Continuous Scrolling Image Strip */}
      <div className="relative w-full overflow-hidden">
        <div className="animate-marquee-fast flex gap-5 px-2">
          {[...GALLERY_ITEMS, ...GALLERY_ITEMS].map((item, idx) => (
            <div
              key={`${item.city}-${idx}`}
              className="group relative h-64 w-80 shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-[#121216] sm:h-72 sm:w-96 transition-all duration-300 hover:border-[#FF5A1F]/50"
            >
              <Image
                src={item.src}
                alt={item.caption}
                fill
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/20 to-transparent" />
              <div className="keep-dark-text absolute bottom-4 left-5 right-5">
                <span className="inline-block rounded-full bg-[#FF5A1F]/90 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                  {item.city}
                </span>
                <div className="mt-1.5 font-display text-sm font-bold text-[#F4EFE6] sm:text-base">
                  {item.caption}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
