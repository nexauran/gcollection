"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { ArrowUpRight, ChevronDown } from "lucide-react";

export default function Home() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 14;
      const ny = (e.clientY / window.innerHeight - 0.5) * 14;
      setParallax({ x: nx, y: ny });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative w-full bg-[#FBF8F4] text-[#3B2418] overflow-x-hidden selection:bg-[#8EC5FF] selection:text-[#3B2418]">
      {/* Site Top Navbar */}
      <Navbar />

      {/* =====================================================================
          HERO SECTION
      ===================================================================== */}
      <section className="relative min-h-[100svh] w-full flex flex-col justify-between pt-16 sm:pt-20 md:pt-24 pb-24 lg:pb-6 overflow-hidden">
        {/* 1. REBUILT PREMIUM WARM CREAM STUDIO BACKGROUND (SUBTLE PARALLAX) */}
        <div
          className="absolute inset-[-16px] z-0 pointer-events-none select-none transition-transform duration-700 ease-out"
          style={{
            transform: `translate3d(${-parallax.x * 0.55}px, ${-parallax.y * 0.55}px, 0)`,
          }}
        >
          {/* Warm Soft Cream Radial Spotlight */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 75% 65% at 50% 44%, #FFFFFF 0%, #FBF8F4 45%, #F2E8DA 100%)",
            }}
          />

          {/* Subtle Masked Dot-Matrix Craft Grid */}
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: "radial-gradient(#3B2418 1px, transparent 1px)",
              backgroundSize: "28px 28px",
              maskImage:
                "radial-gradient(ellipse 68% 60% at 50% 46%, transparent 22%, black 85%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 68% 60% at 50% 46%, transparent 22%, black 85%)",
            }}
          />

          {/* Organic Cream Ribbon Waves & Clean Baby Blue Swooshes (No Glow) */}
          <svg
            viewBox="0 0 1440 900"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
          >
            <defs>
              <linearGradient id="homeStudioWave1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F2E8DA" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#FBF8F4" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="homeStudioWave2" x1="100%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#F2E8DA" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
            </defs>

            <path
              d="M-60 440 C 180 280, 410 340, 560 120 C 310 180, 120 140, -60 220 Z"
              fill="url(#homeStudioWave1)"
            />
            <path
              d="M1500 220 C 1220 320, 1080 540, 880 680 C 1140 620, 1340 660, 1500 540 Z"
              fill="url(#homeStudioWave2)"
            />

            {/* Clean Baby Blue Swoosh — Upper-Left */}
            <path
              d="M -20 180 C 140 145, 250 75, 310 -20 L 270 -20 C 215 60, 115 120, -20 150 Z"
              fill="#8EC5FF"
            />

            {/* Clean Baby Blue Swoosh — Lower-Right */}
            <path
              d="M 1030 920 C 1125 770, 1275 685, 1470 645 L 1470 685 C 1295 720, 1165 795, 1080 920 Z"
              fill="#8EC5FF"
            />
          </svg>

          {/* Fine Tactile Cotton-Paper Grain */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.025] mix-blend-multiply">
            <filter id="homeStudioPaperGrain">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.85"
                numOctaves="3"
                stitchTiles="stitch"
              />
            </filter>
            <rect width="100%" height="100%" filter="url(#homeStudioPaperGrain)" />
          </svg>
        </div>

        {/* 2. DECORATIVE FABRIC FOLDS (TOP-RIGHT CREAM ROTATED SEAMLESSLY, BOTTOM-LEFT BROWN) */}
        <div
          className="absolute -top-6 -right-14 sm:-top-8 sm:-right-16 md:-top-10 md:-right-20 z-[5] pointer-events-none select-none w-[220px] sm:w-[300px] md:w-[360px] lg:w-[420px] animate-fabric-float"
          style={{ animationDelay: "1.2s" }}
          aria-hidden="true"
        >
          <Image
            src="/exp-assets/cream_fabric_m.png"
            alt="Warm cream fabric texture with M patch"
            width={1024}
            height={768}
            priority
            className="w-full h-auto object-contain -rotate-[38deg]"
          />
        </div>

        <div
          className="absolute -bottom-8 -left-10 sm:-bottom-10 sm:-left-12 md:-bottom-12 md:-left-10 z-[5] pointer-events-none select-none w-[190px] sm:w-[270px] md:w-[340px] lg:w-[400px] animate-fabric-float"
          aria-hidden="true"
        >
          <Image
            src="/exp-assets/brown_fabric_m.png"
            alt="Brown fabric texture with M patch"
            width={1024}
            height={768}
            priority
            className="w-full h-auto object-contain"
          />
        </div>

        {/* 3. MAIN HERO CONTENT */}
        <main className="relative z-20 flex-1 flex flex-col items-center justify-center text-center max-w-4xl mx-auto w-full px-4 sm:px-6 pt-1 pb-4 sm:pt-2 sm:pb-5">
          {/* Centerpiece: MAKERS ARK Logo + Animated Blue Orbital Curve & Sparkles */}
          <div className="relative flex items-center justify-center w-full max-w-[335px] sm:max-w-[490px] md:max-w-[580px] lg:max-w-[630px] mb-1 sm:mb-2 animate-hero-fade-up">
            {/* Animated Blue Decorative Orbital Curve Behind Logo */}
            <svg
              viewBox="0 0 600 220"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute w-[124%] sm:w-[132%] h-auto pointer-events-none select-none z-0 animate-orbit-sway"
              aria-hidden="true"
            >
              <ellipse
                cx="300"
                cy="110"
                rx="280"
                ry="72"
                transform="rotate(-8 300 110)"
                stroke="#8EC5FF"
                strokeWidth="2.4"
              />
              <ellipse
                cx="300"
                cy="110"
                rx="264"
                ry="62"
                transform="rotate(-8 300 110)"
                stroke="#3B2418"
                strokeOpacity="0.22"
                strokeWidth="1.2"
                strokeDasharray="8 12"
                className="animate-orbit-dash"
              />
            </svg>

            {/* Left-Bottom 4-Point Sparkle */}
            <svg
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute -left-4 sm:-left-10 bottom-5 sm:bottom-8 w-6 h-6 sm:w-8 sm:h-8 pointer-events-none select-none z-0 animate-sparkle-twinkle"
              aria-hidden="true"
            >
              <path
                d="M18 2L21.5 14.5L34 18L21.5 21.5L18 34L14.5 21.5L2 18L14.5 14.5L18 2Z"
                fill="#8EC5FF"
                stroke="#3B2418"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>

            {/* Right-Top 4-Point Sparkle */}
            <svg
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute -right-3 sm:-right-8 top-3 sm:top-5 w-7 h-7 sm:w-9 sm:h-9 pointer-events-none select-none z-0 animate-sparkle-twinkle"
              style={{ animationDelay: "1.6s" }}
              aria-hidden="true"
            >
              <path
                d="M18 2L21.5 14.5L34 18L21.5 21.5L18 34L14.5 21.5L2 18L14.5 14.5L18 2Z"
                fill="#8EC5FF"
                stroke="#3B2418"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>

            {/* Main MAKERS ARK Transparent Logo PNG */}
            <div className="relative z-10 w-full">
              <Image
                src="/exp-assets/makers_ark_clean_no_background.png"
                alt="MAKERS ARK"
                width={1024}
                height={682}
                priority
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          {/* Below Logo: THE CREATIVE ECOSYSTEM */}
          <h1 className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg font-extrabold tracking-[0.34em] uppercase text-[#3B2418]">
            THE CREATIVE ECOSYSTEM
          </h1>

          {/* Smaller Pill Below: DESIGN • PRINT • DELIVER */}
          <div className="mt-2.5 inline-flex items-center gap-2 sm:gap-2.5 px-4 py-1.5 rounded-full bg-[#F2E8DA]/90 border border-[#3B2418]/10 text-[10px] sm:text-xs font-bold tracking-[0.26em] uppercase text-[#3B2418]">
            <span>DESIGN</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#8EC5FF]" />
            <span>PRINT</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#8EC5FF]" />
            <span>DELIVER</span>
          </div>

          {/* Call-To-Action Buttons */}
          <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
            {/* Primary CTA: SHOP NOW ↗ */}
            <Link
              href="/shop"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#3B2418] hover:bg-[#2A1810] text-[#FFFFFF] font-bold text-xs sm:text-sm tracking-wide shadow-[0_8px_22px_rgba(59,36,24,0.2)] hover:shadow-[0_10px_28px_rgba(59,36,24,0.28)] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 group"
            >
              <span>SHOP NOW</span>
              <ArrowUpRight className="w-4 h-4 text-[#8EC5FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>

            {/* Secondary CTA: EXPLORE COLLECTIONS */}
            <Link
              href="/shop"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#F2E8DA] hover:bg-[#FFFFFF] text-[#3B2418] font-bold text-xs sm:text-sm tracking-wide border-2 border-[#3B2418] hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
            >
              <span>EXPLORE COLLECTIONS</span>
            </Link>
          </div>
        </main>

        {/* 4. MINIMALIST SCROLL INDICATOR */}
        <div className="relative z-20 pt-2 pb-1 flex flex-col items-center justify-center gap-1 select-none pointer-events-none">
          <div className="w-5 h-8 rounded-full border-2 border-[#3B2418] flex justify-center pt-1.5">
            <span className="w-1 h-1.5 rounded-full bg-[#3B2418] animate-bounce" />
          </div>
          <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#3B2418] mt-1">
            Scroll Down
          </span>
          <div className="flex flex-col items-center -space-y-2 text-[#8EC5FF]">
            <ChevronDown className="w-4 h-4 stroke-[2.5]" />
            <ChevronDown className="w-4 h-4 stroke-[2.5] text-[#3B2418]" />
          </div>
        </div>
      </section>

      {/* =====================================================================
          EDITORIAL TICKER BAR
      ===================================================================== */}
      <div className="w-full bg-[#3B2418] text-[#F2E8DA] py-3.5 border-y border-[#3B2418] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-4 sm:gap-7 text-[10px] sm:text-xs font-bold tracking-[0.26em] uppercase">
          <span>CUSTOM PRINTS</span>
          <span className="w-1.5 h-1.5 bg-[#8EC5FF] inline-block" />
          <span>ARCHIVAL POSTERS</span>
          <span className="w-1.5 h-1.5 bg-[#8EC5FF] inline-block" />
          <span>HEAVYWEIGHT APPAREL</span>
          <span className="w-1.5 h-1.5 bg-[#8EC5FF] inline-block" />
          <span>CREATIVE GOODS</span>
          <span className="hidden md:inline-block w-1.5 h-1.5 bg-[#8EC5FF]" />
          <span className="hidden md:inline">PAN-INDIA DELIVERY</span>
        </div>
      </div>
    </div>
  );
}
