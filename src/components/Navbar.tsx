"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { Dumbbell, MapPin, Menu, X, ArrowUpRight, Sun, Moon } from "lucide-react";

const THEME_EVENT = "ironcore-theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getThemeSnapshot(): "dark" | "light" {
  return localStorage.getItem("ironcore-theme") === "light" ? "light" : "dark";
}

function getThemeServerSnapshot(): "dark" | "light" {
  return "dark";
}

interface NavbarProps {
  onOpenTrial: (branchId?: string) => void;
}

export default function Navbar({ onOpenTrial }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    localStorage.setItem("ironcore-theme", next);
    document.documentElement.setAttribute("data-theme", next);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  const navLinks = [
    { label: "Branches", href: "#clubs" },
    { label: "Programs", href: "#programs" },
    { label: "Gallery", href: "#gallery" },
    { label: "3D Gym", href: "/virtual-gym" },
    { label: "Memberships", href: "#membership" },
    { label: "Reviews", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#09090B]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF5A1F] text-white shadow-[0_0_20px_rgba(255,90,31,0.45)] transition-transform group-hover:scale-105">
            <Dumbbell className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-extrabold tracking-tight text-[#F4EFE6] leading-none">
              IRONCORE
            </span>
            <span className="font-mono text-[10px] tracking-[0.22em] text-[#A1A1AA] uppercase">
              GYM • INDIA
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#A1A1AA] transition-colors hover:text-[#F4EFE6]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark and light theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F4EFE6] transition hover:border-[#FF5A1F] hover:text-[#FF5A1F] cursor-pointer"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <a
            href="#clubs"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-[#D99B52] transition hover:border-[#D99B52]/40 hover:bg-white/10"
          >
            <MapPin className="h-3.5 w-3.5 text-[#FF5A1F]" />
            <span>8 Indian Cities</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenTrial()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A1F] px-4 py-2 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,90,31,0.35)] transition hover:bg-[#ff6d38] cursor-pointer"
          >
            <span>Book Free Trial</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile Menu & Theme Buttons */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark and light theme"
            className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-[#F4EFE6]"
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-[#F4EFE6]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#09090B] px-4 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-[#F4EFE6]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenTrial();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5A1F] px-5 py-3 text-sm font-semibold text-white"
            >
              <span>Claim 1-Day Free Trial</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
