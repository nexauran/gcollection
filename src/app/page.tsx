"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import { Sparkles, ChevronDown } from "lucide-react";

export default function Home() {
  return (
    <div className="relative min-h-[100svh] w-full bg-[#F2E8DA] dark:bg-[#180E09] text-[#3B2418] dark:text-[#FAF5EE] transition-colors duration-350 flex flex-col justify-between items-center px-4 sm:px-6 md:px-8 pt-24 sm:pt-32 md:pt-36 pb-24 lg:pb-6 overflow-hidden selection:bg-[#8EC5FF] selection:text-[#3B2418]">

      {/* 0. Frosted Glass Floating Navbar */}
      <Navbar />

      {/* =========================================================================
          1. BACKGROUND & VISUAL ATELIER TEXTURES
      ========================================================================= */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">

        {/* Soft Ambient Warm Sunlight Center Glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[700px] pointer-events-none opacity-85"
          style={{
            background: "radial-gradient(ellipse at center, rgba(255, 252, 246, 0.95) 0%, rgba(242, 232, 218, 0.5) 45%, transparent 75%)",
          }}
        />

        {/* Soft Warm Amber Atelier Radiance Behind Center */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[400px] rounded-full blur-[90px] opacity-45 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, rgba(232, 168, 100, 0.5) 0%, rgba(245, 195, 130, 0.25) 50%, transparent 75%)"
          }}
        />

        {/* Subtle Tactile Dot-Matrix Craft Grid */}
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage: "radial-gradient(#3B2418 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Oversized Abstract G Watermark Patterns (Left & Right) */}
        <div className="absolute -top-16 -left-20 w-96 h-96 rounded-full border-[36px] border-[#3B2418]/[0.03] pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-[420px] h-[420px] rounded-full border-[42px] border-[#3B2418]/[0.03] pointer-events-none" />

        {/* Abstract Paint Stroke & Ink Wash Watermarks */}
        <svg
          className="absolute top-1/4 left-1/12 w-64 h-32 opacity-[0.04] text-[#3B2418] pointer-events-none transform -rotate-12"
          viewBox="0 0 200 60"
          fill="currentColor"
        >
          <path d="M5,25 Q45,5 95,20 T190,15 Q140,45 85,35 T5,25 Z" />
        </svg>

        <svg
          className="absolute bottom-1/4 right-1/12 w-72 h-36 opacity-[0.04] text-[#3B2418] pointer-events-none transform rotate-6"
          viewBox="0 0 200 60"
          fill="currentColor"
        >
          <path d="M10,20 Q60,40 120,15 T195,30 Q130,55 70,40 T10,20 Z" />
        </svg>

        {/* Studio Architectural Margin Guidelines */}
        <div className="hidden xl:flex absolute top-6 left-8 items-center gap-2 text-[9px] tracking-[0.25em] text-[#3B2418]/35 font-mono">
          <span>+</span>
          <span>JAIPUR ATELIER &bull; 26.9124° N, 75.7873° E</span>
        </div>
        <div className="hidden xl:flex absolute top-6 right-8 items-center gap-2 text-[9px] tracking-[0.25em] text-[#3B2418]/35 font-mono">
          <span>EST. 2024 &bull; PAN-INDIA</span>
          <span>+</span>
        </div>
      </div>

      {/* Floating Sparkle Micro-Accents */}
      <Sparkles className="hidden md:block absolute top-[28%] left-[18%] w-5 h-5 text-amber-500/40 animate-pulse duration-1000 pointer-events-none" />
      <Sparkles className="hidden md:block absolute top-[32%] right-[18%] w-4 h-4 text-amber-500/40 animate-pulse duration-700 pointer-events-none" />
      <Sparkles className="hidden md:block absolute bottom-[26%] left-[22%] w-4 h-4 text-amber-500/40 pointer-events-none" />
      <Sparkles className="hidden md:block absolute bottom-[28%] right-[20%] w-5 h-5 text-amber-500/40 animate-pulse duration-1000 pointer-events-none" />

      {/* =========================================================================
          3. MAIN HERO STAGE: BRAND MESSAGING, LOGO, CTAs
      ========================================================================= */}
      <div className="relative z-10 flex-1 flex flex-col justify-center items-center text-center max-w-4xl mx-auto w-full my-auto py-2">

        {/* Central Dominant Logo Stage with Elliptical Orbit & Atelier Backlight Effects */}
        <div className="relative mt-4 sm:mt-6 md:mt-8 mb-2 sm:mb-3 flex items-center justify-center w-full max-w-4xl lg:max-w-5xl px-2 sm:px-4">

          {/* 1. Core Pulsing Warm Atelier Backlight */}
          <div
            className="absolute w-[88%] sm:w-[80%] h-[125%] sm:h-[140%] rounded-[100%] blur-[60px] sm:blur-[85px] pointer-events-none opacity-70 animate-pulse duration-[4000ms]"
            style={{
              background: "radial-gradient(ellipse at center, rgba(238, 178, 112, 0.6) 0%, rgba(245, 215, 160, 0.3) 45%, transparent 75%)"
            }}
          />

          {/* 2. Outer Dashed Orbital Ring (Slow Clockwise Rotation) */}
          <div
            className="absolute w-[108%] sm:w-[114%] h-[138%] sm:h-[150%] rounded-[100%] border border-[#3B2418]/15 border-dashed pointer-events-none transform -rotate-6 animate-[spin_80s_linear_infinite]"
          />

          {/* 3. Inner Fine Bronze Orbital Ring with Cardinal Pointers */}
          <div
            className="absolute w-[98%] sm:w-[104%] h-[120%] sm:h-[132%] rounded-[100%] border border-[#C88A4B]/35 pointer-events-none transform rotate-3 animate-[spin_100s_linear_infinite_reverse]"
          >
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 text-[9px] text-[#C88A4B]/80 font-mono select-none">+</span>
            <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 text-[9px] text-[#C88A4B]/80 font-mono select-none">+</span>
            <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 text-[9px] text-[#C88A4B]/80 font-mono select-none">&bull;</span>
            <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 text-[9px] text-[#C88A4B]/80 font-mono select-none">&bull;</span>
          </div>

          {/* 4. Delicate Artisan Drafting Sunburst Astrolabe Dial */}
          <svg
            className="absolute w-[110%] sm:w-[125%] h-[145%] sm:h-[165%] opacity-20 text-[#C88A4B] pointer-events-none select-none animate-[spin_120s_linear_infinite]"
            viewBox="0 0 400 400"
          >
            <circle cx="200" cy="200" r="135" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 6" />
            <circle cx="200" cy="200" r="170" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="8 8" />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <line
                key={deg}
                x1="200"
                y1="22"
                x2="200"
                y2="46"
                stroke="currentColor"
                strokeWidth="0.8"
                transform={`rotate(${deg} 200 200)`}
              />
            ))}
          </svg>

          {/* Central Logo: Enlaraged Horizontally Sideways */}
          <div className="relative z-10 w-[96%] max-w-[420px] sm:max-w-[580px] md:max-w-[700px] lg:max-w-[820px] transition-all duration-500 hover:scale-[1.02]">
            <img
              src="/logo.png"
              alt="G COLLECTION Brand Logo"
              className="w-full h-auto object-contain drop-shadow-[0_18px_38px_rgba(59,36,24,0.22)] filter transition-all duration-500 hover:drop-shadow-[0_24px_48px_rgba(59,36,24,0.3)]"
            />
          </div>
        </div>

        {/* The G Collection: Druk Wide with Brown Box & Baby Blue G */}
        <div className="mt-3.5 sm:mt-5 w-[96%] max-w-[420px] sm:max-w-[580px] md:max-w-[700px] lg:max-w-[820px] flex items-center justify-center animate-in fade-in duration-500">
          <h1 className="font-druk-wide text-xl sm:text-2xl md:text-3xl text-[#3B2418] dark:text-[#FAF5EE] text-center w-full leading-none flex items-center justify-center flex-wrap gap-1.5 sm:gap-2">
            <span>THE</span>
            <span className="bg-[#3B2418] dark:bg-[#FAF5EE] text-[#8EC5FF] dark:text-[#180E09] px-2 py-0.5 rounded-sm">G</span>
            <span>COLLECTION</span>
          </h1>
        </div>

        {/* Below Logo: Brand Tagline */}
        <div className="mt-1 sm:mt-1.5 animate-in fade-in duration-700">
          <div className="inline-block text-[10px] sm:text-xs font-bold tracking-[0.3em] text-[#3B2418]/80 dark:text-[#FAF5EE]/80 uppercase">
            CRAFT &bull; CREATE &bull; GIFT
          </div>
        </div>

        {/* Main Headline */}
        <h2 className="mt-1 sm:mt-1.5 text-lg sm:text-2xl md:text-3xl lg:text-[2.25rem] font-black uppercase tracking-tight text-[#3B2418] dark:text-[#FAF5EE] leading-tight drop-shadow-2xs">
          DISCOVER MORE. CREATE MORE.
        </h2>

        {/* Brand Description */}
        <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#3B2418]/80 dark:text-[#FAF5EE]/80 max-w-lg mx-auto leading-relaxed font-medium px-2">
          Your destination for creative products, art and craft supplies, stationery, gifts, accessories and everyday lifestyle essentials.
        </p>

        {/* Two CTA Buttons */}
        <div className="mt-4 sm:mt-5 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3.5 w-full sm:w-auto px-4">

          {/* Primary CTA: SHOP NOW → */}
          <a
            href="/shop"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 sm:px-8 sm:py-3.5 rounded-full bg-[#3B2418] dark:bg-[#8EC5FF] text-[#F2E8DA] dark:text-[#180E09] hover:bg-[#8EC5FF] hover:text-[#3B2418] dark:hover:bg-white font-black text-xs uppercase tracking-[0.16em] shadow-[0_8px_20px_rgba(59,36,24,0.18)] dark:shadow-[0_8px_25px_rgba(142,197,255,0.35)] active:scale-95 transition-all duration-300 border border-[#3B2418] dark:border-[#8EC5FF] cursor-pointer group"
          >
            <span>SHOP NOW</span>
            <span className="text-sm group-hover:translate-x-1 transition-transform duration-200">&rarr;</span>
          </a>

          {/* Secondary CTA: EXPLORE CATEGORIES */}
          <a
            href="/shop"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 rounded-full bg-transparent hover:bg-[#3B2418] dark:hover:bg-[#FAF5EE] text-[#3B2418] dark:text-[#FAF5EE] hover:text-[#F2E8DA] dark:hover:text-[#180E09] font-extrabold text-xs uppercase tracking-[0.16em] active:scale-95 transition-all duration-300 border-2 border-[#3B2418] dark:border-[#FAF5EE] cursor-pointer"
          >
            <span>EXPLORE CATEGORIES</span>
          </a>
        </div>

      </div>

      {/* =========================================================================
          4. MINIMAL SCROLL INDICATOR (With guaranteed breathing room)
      ========================================================================= */}
      <div className="relative z-10 shrink-0 mt-3 sm:mt-5 pt-2 pb-1 flex flex-col items-center justify-center text-center select-none pointer-events-none">
        <span className="text-[9px] uppercase tracking-[0.25em] font-mono text-[#3B2418]/50 font-bold mb-1">
          SCROLL TO EXPLORE
        </span>
        <ChevronDown className="w-4 h-4 text-[#3B2418]/60 animate-bounce" />
      </div>

    </div>
  );
}
