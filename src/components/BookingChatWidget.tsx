"use client";

import React, { useState } from "react";
import { MessageCircle, X, Send, ArrowUpRight, Dumbbell } from "lucide-react";
import { BRANCHES } from "@/data/gymData";

interface BookingChatWidgetProps {
  onOpenTrial: (branchId?: string) => void;
}

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  actionBranchId?: string;
  showTrialCta?: boolean;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "m-1",
    sender: "bot",
    text: "Namaste! Welcome to IronCore Gym India. Want to book a 1-day free trial, check branch hours, or compare All-India Pass pricing?",
  },
];

export default function BookingChatWidget({ onOpenTrial }: BookingChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");

  const pushReply = (userText: string, botReply: Omit<ChatMessage, "id" | "sender">) => {
    const uid = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setMessages((prev) => [
      ...prev,
      { id: `u-${uid}`, sender: "user", text: userText },
      { id: `b-${uid}`, sender: "bot", ...botReply },
    ]);
  };

  const handleQuickAction = (type: "trial" | "pricing" | "hours") => {
    if (type === "trial") {
      pushReply("Book a 1-Day Free Trial", {
        text: "Awesome! You can claim a complimentary 1-day pass at any of our 8 Indian branches. Click below to pick your city and time slot:",
        showTrialCta: true,
      });
    } else if (type === "pricing") {
      pushReply("All-India Pass Pricing", {
        text: "Single-branch memberships start at ₹3,299/mo (Jaipur) to ₹4,999/mo (Mumbai). The All-India Gym Pass (all 8 cities + ice bath & sauna) is ₹5,999/mo (or ₹4,799/mo billed annually).",
        showTrialCta: true,
      });
    } else {
      pushReply("Branch Hours & Locations", {
        text: "All 8 branches (Mumbai, Bengaluru, New Delhi, Kolkata, Hyderabad, Pune, Chennai, Jaipur) open at 05:00–05:30 AM and stay open until 10:00–11:00 PM IST daily.",
      });
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput("");

    const lower = trimmed.toLowerCase();
    const matchedBranch = BRANCHES.find((b) => lower.includes(b.city.toLowerCase()));

    if (matchedBranch) {
      pushReply(trimmed, {
        text: `${matchedBranch.city} (${matchedBranch.code}) is at ${matchedBranch.address}. Hours: ${matchedBranch.timings}. Membership starts at ₹${matchedBranch.monthlyPrice.toLocaleString("en-IN")}/mo.`,
        actionBranchId: matchedBranch.id,
        showTrialCta: true,
      });
      return;
    }

    if (lower.includes("book") || lower.includes("trial") || lower.includes("pass")) {
      pushReply(trimmed, {
        text: "Let's get your 1-day free gym pass booked! Click the button below to select your branch and preferred slot.",
        showTrialCta: true,
      });
      return;
    }

    pushReply(trimmed, {
      text: "Thanks for reaching out! You can book a free 1-day gym trial at any of our 8 Indian branches or ask me about a specific city (e.g., Mumbai, Bengaluru, Delhi).",
      showTrialCta: true,
    });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {/* Chat Panel */}
      {isOpen && (
        <div className="mb-3 w-[340px] sm:w-[370px] overflow-hidden rounded-3xl border border-white/15 bg-[#121216] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#18181F] px-5 py-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF5A1F] text-white">
                <Dumbbell className="h-4 w-4" />
              </div>
              <div>
                <div className="font-display text-sm font-bold text-[#F4EFE6]">
                  IronCore Booking Desk
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>ONLINE • 8 INDIAN CITIES</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close booking chat"
              className="rounded-full p-1.5 text-[#A1A1AA] transition hover:bg-white/10 hover:text-[#F4EFE6] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="max-h-72 overflow-y-auto space-y-3 p-4 bg-[#0B0B0E]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${
                    msg.sender === "user"
                      ? "bg-[#FF5A1F] text-white rounded-br-sm"
                      : "border border-white/10 bg-[#16161C] text-[#E4E4E7] rounded-bl-sm"
                  }`}
                >
                  {msg.text}
                </div>
                {msg.showTrialCta && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onOpenTrial(msg.actionBranchId);
                    }}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#FF5A1F]/15 border border-[#FF5A1F]/50 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#FF8A5B] transition hover:bg-[#FF5A1F] hover:text-white cursor-pointer"
                  >
                    <span>
                      {msg.actionBranchId ? "Book Trial at This Branch" : "Open Booking Form"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Quick Chips */}
          <div className="flex flex-wrap gap-1.5 border-t border-white/10 bg-[#121216] px-4 py-2.5">
            <button
              type="button"
              onClick={() => handleQuickAction("trial")}
              className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-[#F4EFE6] transition hover:border-[#FF5A1F] cursor-pointer"
            >
              Book Free Trial
            </button>
            <button
              type="button"
              onClick={() => handleQuickAction("pricing")}
              className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-[#F4EFE6] transition hover:border-[#FF5A1F] cursor-pointer"
            >
              All-India Pass ₹
            </button>
            <button
              type="button"
              onClick={() => handleQuickAction("hours")}
              className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-[#F4EFE6] transition hover:border-[#FF5A1F] cursor-pointer"
            >
              Gym Hours
            </button>
          </div>

          {/* Input */}
          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-white/10 bg-[#121216] px-3 py-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about a city or trial..."
              className="flex-1 bg-transparent px-2 py-1 text-xs text-[#F4EFE6] placeholder:text-[#71717A] outline-none sm:text-sm"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF5A1F] text-white transition hover:bg-[#ff6d38] cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open booking chat"
        className="group flex items-center gap-2.5 rounded-full bg-[#FF5A1F] px-5 py-3.5 text-sm font-bold text-white shadow-[0_10px_30px_rgba(255,90,31,0.45)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ff6d38] cursor-pointer"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
        </span>
        <MessageCircle className="h-4 w-4" />
        <span>{isOpen ? "Close" : "Book / Chat"}</span>
      </button>
    </div>
  );
}
