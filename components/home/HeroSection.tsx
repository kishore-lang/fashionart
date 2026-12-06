"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Play, ShieldCheck, Award } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative min-h-[82svh] sm:min-h-[90svh] flex flex-col justify-between overflow-hidden bg-[#120902] text-[#FBF6EE] pt-4 sm:pt-8 pb-5 sm:pb-8 w-full select-none">
      {/* Soft Centered Golden Studio Aura matching couture-hero.webp */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[340px] h-[340px] sm:w-[580px] sm:h-[580px] rounded-full bg-[#E8B520]/10 blur-[110px]" />
      </div>

      {/* Main Studio Stage */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto flex flex-col items-center justify-center">
        {/* Top Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-[#E8B520]/30 text-[#E8B520] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] mb-3 sm:mb-5"
        >
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
          <span>Govt Authorised • Gandhipuram, Coimbatore</span>
        </motion.div>

        {/* Centerpiece Composition: Typography Flanking Bespoke Couture Mannequin */}
        <div className="relative w-full flex flex-col items-center justify-center">
          {/* Desktop / Tablet Split Typography behind & flanking silhouette */}
          <div className="relative w-full max-w-5xl flex items-center justify-center">
            <motion.span
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65 }}
              className="hidden md:block font-heading italic font-normal text-5xl lg:text-7xl xl:text-[84px] text-[#E8B520]/90 tracking-tight pr-4 lg:pr-10 select-none z-0"
            >
              Fashion
            </motion.span>

            {/* Studio Mannequin Asset */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative w-[240px] h-[250px] sm:w-[340px] sm:h-[360px] lg:w-[400px] lg:h-[420px] shrink-0 z-10"
            >
              <Image
                src="/images/studio/couture-hero.webp"
                alt="Bespoke Royal Maroon Zardosi Gown - Fashion Art Institute"
                fill
                priority
                sizes="(max-width: 640px) 240px, (max-width: 1024px) 340px, 400px"
                className="object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)]"
              />
            </motion.div>

            <motion.span
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65 }}
              className="hidden md:block font-heading italic font-normal text-5xl lg:text-7xl xl:text-[84px] text-[#FBF6EE] tracking-tight pl-4 lg:pl-10 select-none z-0"
            >
              Couture
            </motion.span>
          </div>

          {/* Mobile Compact Headline directly below silhouette */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:hidden font-heading text-3xl sm:text-4xl font-bold text-center text-[#FBF6EE] leading-tight mt-1"
          >
            Design Your <span className="italic font-normal text-[#E8B520]">Couture</span> Dream.
          </motion.h1>
        </div>

        {/* Bottom Interactive Bar matching Minimal Luxury Studio Feel */}
        <div className="w-full max-w-6xl mt-3 sm:mt-5 pt-3 sm:pt-5 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left Concise Studio Description */}
          <p className="text-xs sm:text-sm text-[#F4DCD6]/80 max-w-sm text-center md:text-left leading-relaxed">
            Zero-wrinkle pattern drafting, 79-stitch bridal Aari embroidery &amp; boutique leadership by{" "}
            <strong className="text-[#E8B520] font-semibold">Suguna Shanmugam</strong>.
          </p>

          {/* Center Compact CTA Row */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 w-full md:w-auto">
            <Link href="/courses">
              <Button
                variant="gold"
                size="md"
                className="shadow-gold font-bold text-xs sm:text-sm px-5 py-2.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Explore Courses</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>

            <a href="#atelier-process">
              <Button
                variant="outline"
                size="md"
                className="border-[#E8B520]/45 bg-white/5 text-[#FBF6EE] hover:bg-[#E8B520]/15 text-xs sm:text-sm px-4 py-2.5 gap-1.5"
              >
                <Play className="w-3 h-3 text-[#E8B520] fill-[#E8B520]" />
                <span>Scroll Craft</span>
              </Button>
            </a>
          </div>

          {/* Right Minimal Stat Mark */}
          <div className="hidden lg:flex items-center gap-3 text-right">
            <div>
              <span className="font-heading text-2xl font-bold text-[#E8B520] leading-none block">
                3,500+
              </span>
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#F4DCD6]/70">
                Women Couturiers • URF Record
              </span>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#E8B520]/15 border border-[#E8B520]/30 flex items-center justify-center text-[#E8B520]">
              <Award className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
