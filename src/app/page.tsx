"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import IndiaBranchExplorer from "@/components/IndiaBranchExplorer";
import DisciplinesSection from "@/components/DisciplinesSection";
import GalleryMarqueeSection from "@/components/GalleryMarqueeSection";
// import VirtualGymPromoSection from "@/components/VirtualGymPromoSection";
import MembershipPassport from "@/components/MembershipPassport";
import BmiBodyIndexSection from "@/components/BmiBodyIndexSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import CoachesAndFooter from "@/components/CoachesAndFooter";
import TrialBookingModal from "@/components/TrialBookingModal";
import BookingChatWidget from "@/components/BookingChatWidget";

import { GYM_PROGRAMS } from "@/data/gymData";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalBranchId, setModalBranchId] = useState<string | undefined>(undefined);
  const [activeProgramId, setActiveProgramId] = useState<string>(GYM_PROGRAMS[0].id);

  const handleOpenTrial = (branchId?: string) => {
    setModalBranchId(branchId);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-[#F4EFE6]">
      <Navbar onOpenTrial={handleOpenTrial} />
      <main className="flex-1">
        <HeroSection onOpenTrial={handleOpenTrial} />
        <IndiaBranchExplorer onBookBranch={handleOpenTrial} />
        <DisciplinesSection activeId={activeProgramId} onSelect={setActiveProgramId} />
        <GalleryMarqueeSection />
        {/* <VirtualGymPromoSection /> */}
        <MembershipPassport onOpenTrial={handleOpenTrial} />
        <BmiBodyIndexSection onOpenTrial={handleOpenTrial} />
        <TestimonialsSection />
        <FaqSection />
        <CoachesAndFooter
          onOpenTrial={handleOpenTrial}
          onSelectProgram={setActiveProgramId}
        />
      </main>
      <BookingChatWidget onOpenTrial={handleOpenTrial} />
      {modalOpen && (
        <TrialBookingModal
          key={modalBranchId || "default"}
          initialBranchId={modalBranchId}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}
