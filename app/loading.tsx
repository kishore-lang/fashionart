import React from "react";
import { Sparkles } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-[65vh] w-full flex flex-col items-center justify-center bg-[#FBF6EE] px-4 py-20">
      <div className="relative flex flex-col items-center gap-4 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#4A2511] text-[#E8B520] flex items-center justify-center shadow-gold animate-pulse">
          <Sparkles className="w-7 h-7" />
        </div>
        <div className="space-y-1">
          <p className="font-heading text-xl font-bold text-[#4A2511]">
            Fashion Art Institute
          </p>
          <p className="text-xs uppercase tracking-[0.22em] text-[#8F6C07] font-semibold">
            Loading Atelier Experience...
          </p>
        </div>
        <div className="w-48 h-1 rounded-full bg-[#4A2511]/10 overflow-hidden mt-1">
          <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#E8B520] to-[#4A2511] animate-[pulse_1s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}
