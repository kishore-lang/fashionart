"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Clock, Layers, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface TrackOption {
  id: string;
  label: string;
  badge: string;
  title: string;
  price: string;
  duration: string;
  modules: string;
  summary: string;
  href: string;
}

const ATELIER_TRACKS: TrackOption[] = [
  {
    id: "diploma",
    label: "Diploma",
    badge: "Most Popular",
    title: "Diploma in Fashion Designing",
    price: "₹24,000",
    duration: "120 Days • Offline / Online",
    modules: "85 Practical Modules",
    summary:
      "Complete foundation from fashion illustration and body measurement formulas to bridal gowns, kurtis, and Central Govt certified portfolio mastery.",
    href: "/courses/diploma-in-fashion-designing",
  },
  {
    id: "aari",
    label: "Bridal Aari",
    badge: "79 Stitches",
    title: "Advanced Aari & Zardosi",
    price: "₹12,500",
    duration: "45 Days • Cot Frame Lab",
    modules: "92 Systematic Steps",
    summary:
      "Master golden metallic wirework, French knots, cutwork, mirror work, and bridal neckline layout engineering.",
    href: "/courses/advanced-aari-embroidery",
  },
  {
    id: "tailoring",
    label: "Master Cut",
    badge: "Zero Wrinkle",
    title: "Master Tailoring Program",
    price: "₹15,000",
    duration: "60 Days • Practical Machine",
    modules: "64 Pattern Drafts",
    summary:
      "Precision cutting formulas for princess-cut bridal blouses, katori blouses, salwars, and zero-alteration boutique fittings.",
    href: "/courses/master-tailoring-course",
  },
  {
    id: "self",
    label: "Self Design",
    badge: "Homemaker Fav",
    title: "Self-Designing Course",
    price: "₹9,500",
    duration: "30 Days • Beginner Friendly",
    modules: "40 Guided Outfits",
    summary:
      "Designed for beginners who want to stitch tailored designer outfits for themselves and launch home tailoring orders.",
    href: "/courses/self-designing-course",
  },
];

export function AtelierCourseSelector() {
  const [selectedId, setSelectedId] = useState<string>("diploma");
  const active = ATELIER_TRACKS.find((t) => t.id === selectedId) || ATELIER_TRACKS[0];

  return (
    <section className="py-12 sm:py-20 bg-[#E0D0B9] text-[#4A2511] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left Interactive Track Selector Card (Matches reel_2.jpg card feel) */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="bg-[#FAF4EA]/85 backdrop-blur-md rounded-3xl p-5 sm:p-7 border border-[#4A2511]/15 shadow-soft-lg space-y-5">
              {/* Compact Track Pill Selector */}
              <div className="grid grid-cols-4 gap-1.5 bg-[#4A2511]/10 p-1 rounded-2xl">
                {ATELIER_TRACKS.map((track) => {
                  const isActive = track.id === selectedId;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => setSelectedId(track.id)}
                      className={`py-2 px-1 rounded-xl text-[11px] font-bold transition-all cursor-pointer truncate ${
                        isActive
                          ? "bg-[#4A2511] text-[#E8B520] shadow-sm"
                          : "text-[#4A2511]/75 hover:text-[#4A2511]"
                      }`}
                    >
                      {track.label}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E8B520]/25 text-[#4A2511] text-[10px] font-bold uppercase tracking-wider mb-1.5">
                        <Sparkles className="w-3 h-3 text-[#8F6C07]" />
                        {active.badge}
                      </span>
                      <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#4A2511] leading-tight">
                        {active.title}
                      </h2>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-heading text-2xl sm:text-3xl font-bold text-[#4A2511]">
                        {active.price}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#4A2511]/80 leading-relaxed">
                    {active.summary}
                  </p>

                  {/* Compact Meta Chips */}
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <div className="bg-white/70 rounded-xl px-3 py-2 border border-[#4A2511]/10 flex items-center gap-2 text-xs font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#8F6C07] shrink-0" />
                      <span className="truncate">{active.duration}</span>
                    </div>
                    <div className="bg-white/70 rounded-xl px-3 py-2 border border-[#4A2511]/10 flex items-center gap-2 text-xs font-medium">
                      <Layers className="w-3.5 h-3.5 text-[#8F6C07] shrink-0" />
                      <span className="truncate">{active.modules}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 pt-1">
                    <Link href={active.href} className="flex-1">
                      <Button variant="primary" size="md" className="w-full justify-center gap-2">
                        <span>View Full Syllabus</span>
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Link href="/contact">
                      <Button variant="outline" size="md" className="border-[#4A2511]/30">
                        Free Demo
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Isolated Atelier Equipment Visual (Seamless over #E0D0B9) */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-xl aspect-[4/3]">
              <Image
                src="/images/studio/tailoring-atelier.webp"
                alt="Vintage Black and Gold Sewing Machine, Silk Spools & Pattern Scroll"
                fill
                sizes="(max-width: 1024px) 100vw, 620px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
