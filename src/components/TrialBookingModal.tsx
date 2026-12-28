"use client";

import React, { useState } from "react";
import { X, CheckCircle2, Dumbbell, MapPin, Calendar } from "lucide-react";
import { BRANCHES, GYM_PROGRAMS } from "@/data/gymData";

interface TrialBookingModalProps {
  initialBranchId?: string;
  onClose: () => void;
}

const SLOTS = ["06:00 AM IST", "07:30 AM IST", "06:00 PM IST", "07:30 PM IST"];

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatReadableDate(dateStr: string): string {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  return dt.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatCustomTime(time24: string): string {
  if (!time24) return "Custom Time";
  const [hStr, mStr] = time24.split(":");
  const h = Number(hStr);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  return `${String(h12).padStart(2, "0")}:${mStr} ${suffix} IST`;
}

export default function TrialBookingModal({
  initialBranchId,
  onClose,
}: TrialBookingModalProps) {
  const [branchId, setBranchId] = useState(initialBranchId || BRANCHES[0].id);
  const [programId, setProgramId] = useState(GYM_PROGRAMS[0].id);
  const [selectedDate, setSelectedDate] = useState<string>(() => getTodayDateString());
  const [slot, setSlot] = useState(SLOTS[0]);
  const [customTime, setCustomTime] = useState("09:00");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const minDate = getTodayDateString();
  const selectedBranch = BRANCHES.find((b) => b.id === branchId) || BRANCHES[0];
  const selectedProgram = GYM_PROGRAMS.find((d) => d.id === programId) || GYM_PROGRAMS[0];
  const displaySlot = slot === "CUSTOM" ? formatCustomTime(customTime) : slot;
  const displayDate = formatReadableDate(selectedDate);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
      <div className="relative w-full max-w-lg rounded-3xl border border-white/15 bg-[#121216] p-6 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 rounded-full border border-white/10 p-2 text-[#A1A1AA] transition hover:text-[#F4EFE6] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {!submitted ? (
          <>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF5A1F]">
              <Dumbbell className="h-4 w-4" />
              <span>1-DAY COMPLIMENTARY GYM PASS</span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-extrabold text-[#F4EFE6]">
              Book Your Free Gym Trial
            </h3>
            <p className="mt-1 text-sm text-[#A1A1AA]">
              Includes full gym floor access, trainer orientation, and steam/sauna at your chosen
              branch.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block font-mono text-xs uppercase text-[#A1A1AA] mb-1.5">
                  Select India Branch
                </label>
                <select
                  value={branchId}
                  onChange={(e) => setBranchId(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4EFE6] outline-none focus:border-[#FF5A1F]"
                >
                  {BRANCHES.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.city} — {b.neighborhood} ({b.code})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-mono text-xs uppercase text-[#A1A1AA] mb-1.5">
                  Preferred Workout Focus
                </label>
                <select
                  value={programId}
                  onChange={(e) => setProgramId(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4EFE6] outline-none focus:border-[#FF5A1F]"
                >
                  {GYM_PROGRAMS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} — {d.subtitle}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-mono text-xs uppercase text-[#A1A1AA] mb-1.5">
                  Select Date
                </label>
                <input
                  type="date"
                  required
                  min={minDate}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 font-mono text-sm text-[#F4EFE6] outline-none focus:border-[#FF5A1F] [color-scheme:dark]"
                />
              </div>

              <div>
                <label className="block font-mono text-xs uppercase text-[#A1A1AA] mb-1.5">
                  Preferred Time Slot
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {SLOTS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlot(s)}
                      className={`rounded-xl border px-3 py-2 font-mono text-xs transition cursor-pointer ${
                        slot === s
                          ? "border-[#FF5A1F] bg-[#FF5A1F]/15 text-[#FF8A5B]"
                          : "border-white/10 bg-[#09090B] text-[#A1A1AA] hover:text-[#F4EFE6]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSlot("CUSTOM")}
                    className={`col-span-2 sm:col-span-2 rounded-xl border px-3 py-2 font-mono text-xs transition cursor-pointer ${
                      slot === "CUSTOM"
                        ? "border-[#FF5A1F] bg-[#FF5A1F]/15 text-[#FF8A5B]"
                        : "border-white/10 bg-[#09090B] text-[#A1A1AA] hover:text-[#F4EFE6]"
                    }`}
                  >
                    + Custom Time
                  </button>
                </div>

                {slot === "CUSTOM" && (
                  <div className="mt-2.5 flex items-center gap-3 rounded-xl border border-[#FF5A1F]/40 bg-[#09090B] px-3.5 py-2">
                    <span className="font-mono text-xs text-[#A1A1AA]">PICK TIME (IST):</span>
                    <input
                      type="time"
                      required
                      value={customTime}
                      onChange={(e) => setCustomTime(e.target.value)}
                      className="flex-1 bg-transparent font-mono text-sm text-[#F4EFE6] outline-none [color-scheme:dark]"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-xs uppercase text-[#A1A1AA] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Aarav Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#52525B] outline-none focus:border-[#FF5A1F]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs uppercase text-[#A1A1AA] mb-1.5">
                    Mobile (+91)
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98200 12345"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#52525B] outline-none focus:border-[#FF5A1F]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-[#FF5A1F] py-3.5 text-sm font-bold text-white shadow-[0_0_24px_rgba(255,90,31,0.4)] transition hover:bg-[#ff6d38] cursor-pointer"
              >
                Confirm Gym Pass at {selectedBranch.city}
              </button>
            </form>
          </>
        ) : (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-4 font-display text-2xl font-extrabold text-[#F4EFE6]">
              Gym Pass Reserved, {name}!
            </h3>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Show this pass code at the {selectedBranch.city} front desk.
            </p>

            <div className="mt-6 rounded-2xl border border-[#FF5A1F]/40 bg-[#09090B] p-5 text-left space-y-2.5">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="font-mono text-xs text-[#A1A1AA]">PASS CODE</span>
                <span className="font-mono text-sm font-bold text-[#FF5A1F]">
                  IRON-{selectedBranch.code}-TRIAL
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#F4EFE6]">
                <MapPin className="h-4 w-4 text-[#D99B52]" />
                <span>
                  {selectedBranch.city} ({selectedBranch.neighborhood})
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#F4EFE6]">
                <Calendar className="h-4 w-4 text-[#D99B52]" />
                <span>
                  {selectedProgram.name} • {displayDate} • {displaySlot}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-full border border-white/20 bg-white/5 py-3 text-sm font-semibold text-[#F4EFE6] hover:bg-white/10 cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
