"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import {
  ArrowUpRight,
  ChevronDown,
  ShoppingBag,
  Compass,
  BookOpen,
  Palette,
  Heart,
} from "lucide-react";

const MARKETPLACE_CATEGORIES = [
  "All",
  "Art & Painting",
  "Stationery",
  "DIY Kits",
  "Frames & Decor",
  "Crochet & Yarn",
  "Gift & Packaging",
];

const FEATURED_PRODUCTS = [
  {
    id: 1,
    title: "Master Artist Bristle Brush Set",
    category: "Art & Painting",
    price: 649,
    image: "/hero/hero-bg-2.jpg",
    badge: "Bestseller",
  },
  {
    id: 2,
    title: "Espresso Linen Hardbound Journal",
    category: "Stationery",
    price: 499,
    image: "/hero/hero-bg-3.jpg",
    badge: "180 GSM",
  },
  {
    id: 3,
    title: "Slow-Craft Macrame DIY Kit",
    category: "DIY Kits",
    price: 599,
    image: "/hero/hero-bg-4.jpg",
    badge: "Beginner",
  },
  {
    id: 4,
    title: "Botanical Brass Wax Seal Kit",
    category: "Gift & Packaging",
    price: 799,
    image: "/hero/hero-bg-9.jpg",
    badge: "Gift Ready",
  },
  {
    id: 5,
    title: "Solid Teak Studio Frame (A4)",
    category: "Frames & Decor",
    price: 899,
    image: "/hero/hero-bg-5.jpg",
    badge: "Handcrafted",
  },
  {
    id: 6,
    title: "Combed Cotton Crochet Yarn Pack",
    category: "Crochet & Yarn",
    price: 549,
    image: "/hero/hero-bg-6.jpg",
    badge: "6 Shades",
  },
  {
    id: 7,
    title: "Gouache Pigment Studio Set",
    category: "Art & Painting",
    price: 749,
    image: "/hero/hero-bg-7.jpg",
    badge: "Rich Matte",
  },
  {
    id: 8,
    title: "Archival Sketchbook & Fineliners",
    category: "Stationery",
    price: 449,
    image: "/hero/hero-bg-8.jpg",
    badge: "Studio Pick",
  },
];

const ECOSYSTEM_PILLARS = [
  {
    index: "01",
    pillar: "Shop",
    title: "Creative Marketplace",
    tag: "Supplies & Handmade",
    description:
      "Art & painting supplies, fine stationery, crochet & knitting yarn, DIY kits, frames, ribbons, and packaging.",
    cta: "Browse Shop",
    href: "/shop",
    icon: ShoppingBag,
  },
  {
    index: "02",
    pillar: "Discover",
    title: "Ideas & Inspiration",
    tag: "Trends & Drops",
    description:
      "Explore fresh project inspiration, curated collections, new studio tools, and emerging creative trends.",
    cta: "Explore Ideas",
    href: "/discover",
    icon: Compass,
  },
  {
    index: "03",
    pillar: "Learn",
    title: "DIY Tutorials",
    tag: "Guides & Workshops",
    description:
      "Step-by-step craft tutorials, creative demonstrations, and beginner-friendly guides to grow your skills.",
    cta: "Start Learning",
    href: "/discover",
    icon: BookOpen,
  },
  {
    index: "04",
    pillar: "Create",
    title: "Arts, Frames & DIYs",
    tag: "Hands-On Making",
    description:
      "Painting supplies, custom frames, crochet essentials, ribbons, and curated DIY kits to craft your own creations.",
    cta: "Start Creating",
    href: "/shop",
    icon: Palette,
  },
];

export default function Home() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [activeCategory, setActiveCategory] = useState("All");
  const [savedIds, setSavedIds] = useState<number[]>([]);

  const toggleSave = (id: number) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredProducts =
    activeCategory === "All"
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((p) => p.category === activeCategory);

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
      <section className="relative min-h-[100svh] w-full flex flex-col justify-between pt-28 sm:pt-24 md:pt-24 pb-6 sm:pb-8 lg:pb-6 overflow-hidden">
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
          <div className="group relative flex items-center justify-center w-full max-w-[395px] sm:max-w-[490px] md:max-w-[580px] lg:max-w-[630px] mb-1 sm:mb-2 animate-hero-fade-up cursor-pointer">
            {/* Animated Blue Decorative Orbital Curve Behind Logo */}
            <div className="absolute w-[124%] sm:w-[132%] pointer-events-none select-none z-0 transition-transform duration-500 ease-out group-hover:scale-105">
              <svg
                viewBox="0 0 600 220"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto animate-orbit-sway"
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
            </div>

            {/* Left-Bottom 4-Point Sparkle */}
            <svg
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute -left-4 sm:-left-10 bottom-5 sm:bottom-8 w-6 h-6 sm:w-8 sm:h-8 pointer-events-none select-none z-0 animate-sparkle-twinkle transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-x-2 group-hover:translate-y-1 group-hover:scale-125 group-hover:rotate-12"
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
              className="absolute -right-3 sm:-right-8 top-3 sm:top-5 w-7 h-7 sm:w-9 sm:h-9 pointer-events-none select-none z-0 animate-sparkle-twinkle transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-2 group-hover:-translate-y-1 group-hover:scale-125 group-hover:-rotate-12"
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
            <div className="relative z-10 w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-[1.06] group-hover:-translate-y-2 group-hover:-rotate-1 group-active:scale-[0.98]">
              <Image
                src="/exp-assets/makers_ark_clean_no_background.png"
                alt="MAKERS ARK"
                width={1024}
                height={682}
                priority
                className="w-full h-auto object-contain transition-all duration-500 drop-shadow-[0_10px_20px_rgba(59,36,24,0.1)] group-hover:drop-shadow-[0_24px_38px_rgba(59,36,24,0.22)]"
              />
            </div>
          </div>

          {/* Below Logo: THE CREATIVE ECOSYSTEM */}
          <h1 className="mt-3 sm:mt-4 text-base md:text-lg font-black tracking-[0.34em] sm:tracking-[0.42em] uppercase text-[#3B2418]">
            THE <span className="text-[#8EC5FF]">CREATIVE</span> ECOSYSTEM
          </h1>

          {/* Minimal Core Message: SHOP • DISCOVER • LEARN • CREATE */}
          <div className="mt-2 inline-flex items-center gap-2 sm:gap-2.5 text-[11px] font-bold tracking-[0.24em] sm:tracking-[0.28em] uppercase text-[#3B2418]/75">
            <span>SHOP</span>
            <span className="w-1 h-1 rounded-full bg-[#8EC5FF]" />
            <span>DISCOVER</span>
            <span className="w-1 h-1 rounded-full bg-[#8EC5FF]" />
            <span>LEARN</span>
            <span className="w-1 h-1 rounded-full bg-[#8EC5FF]" />
            <span>CREATE</span>
          </div>

          {/* Main Headline */}
          <h2 className="mt-6 sm:mt-8 text-2xl md:text-3xl font-black uppercase tracking-tight text-[#3B2418] leading-tight">
            DISCOVER MORE. CREATE MORE.
          </h2>

          {/* Brand Description */}
          <p className="mt-1.5 text-sm text-[#3B2418]/85 max-w-lg mx-auto leading-relaxed font-semibold px-2">
            Your destination for creative products, art and craft supplies, stationery, gifts, accessories and everyday lifestyle essentials.
          </p>

          {/* Call-To-Action Buttons */}
          <div className="mt-4 sm:mt-5 grid grid-cols-2 sm:flex sm:flex-row items-center justify-center gap-2.5 sm:gap-4 w-full sm:w-auto">
            {/* Primary CTA: SHOP NOW ↗ */}
            <Link
              href="/shop"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-8 py-3 sm:py-3.5 rounded-full bg-[#3B2418] hover:bg-[#2A1810] text-[#FFFFFF] font-extrabold text-[11px] sm:text-sm tracking-wide shadow-[0_8px_22px_rgba(59,36,24,0.2)] hover:shadow-[0_10px_28px_rgba(59,36,24,0.28)] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 whitespace-nowrap group"
            >
              <span>SHOP NOW</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8EC5FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
            </Link>

            {/* Secondary CTA: EXPLORE COLLECTIONS */}
            <Link
              href="/shop"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-8 py-3 sm:py-3.5 rounded-full bg-[#F2E8DA] hover:bg-[#FFFFFF] text-[#3B2418] font-extrabold text-[11px] sm:text-sm tracking-wide border-2 border-[#3B2418] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 whitespace-nowrap"
            >
              <span>EXPLORE COLLECTIONS</span>
            </Link>
          </div>
        </main>

        {/* 4. MINIMALIST SCROLL INDICATOR */}
        <div className="relative z-20 pt-2 pb-1 flex flex-col items-center justify-center gap-1 select-none pointer-events-none">
          <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#3B2418]">
            Scroll Down
          </span>
          <div className="flex flex-col items-center -space-y-2 text-[#8EC5FF]">
            <ChevronDown className="w-4 h-4 stroke-[2.5]" />
            <ChevronDown className="w-4 h-4 stroke-[2.5] text-[#3B2418]" />
          </div>
        </div>
      </section>

      {/* =====================================================================
          EDITORIAL MARQUEE TICKER BAR (SINGLE LINE + HORIZONTAL ANIMATION)
      ===================================================================== */}
      <div className="w-full bg-[#3B2418] text-[#F2E8DA] py-3.5 border-y border-[#3B2418] overflow-hidden">
        <div className="flex w-max whitespace-nowrap animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 text-xs font-extrabold tracking-[0.26em] uppercase shrink-0"
            >
              <span>CREATIVE MARKETPLACE</span>
              <span className="w-1.5 h-1.5 bg-[#8EC5FF] inline-block shrink-0" />
              <span>ARTS, FRAMES &amp; DIYS</span>
              <span className="w-1.5 h-1.5 bg-[#8EC5FF] inline-block shrink-0" />
              <span>DIY TUTORIALS</span>
              <span className="w-1.5 h-1.5 bg-[#8EC5FF] inline-block shrink-0" />
              <span>INSPIRATION</span>
              <span className="w-1.5 h-1.5 bg-[#8EC5FF] inline-block shrink-0" />
              <span>MAKER COMMUNITY</span>
              <span className="w-1.5 h-1.5 bg-[#8EC5FF] inline-block shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* =====================================================================
          PHASE 2: THE 4 ECOSYSTEM PILLARS (SHOP • DISCOVER • LEARN • CREATE)
      ===================================================================== */}
      <section className="relative w-full bg-[#FBF8F4] py-16 sm:py-24 px-4 sm:px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F2E8DA] border border-[#3B2418]/10 text-[11px] font-bold tracking-[0.24em] uppercase text-[#3B2418] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8EC5FF]" />
                <span>01 &bull; THE ECOSYSTEM</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-[2.5rem] font-black uppercase tracking-tight text-[#3B2418] leading-tight">
                Shop. Discover.{" "}
                <span className="text-[#8EC5FF]">Learn.</span> Create.
              </h2>
            </div>

            <p className="text-sm text-[#3B2418]/80 max-w-md leading-relaxed font-semibold">
              More than an online craft store — MAKERS ARK brings together art
              &amp; craft supplies, frames, DIY kits, inspiration, and hands-on
              learning in one unified home.
            </p>
          </div>

          {/* 4-Card Ecosystem Grid (2 per line on mobile, 4 on desktop) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {ECOSYSTEM_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.pillar}
                  href={item.href}
                  className="group relative rounded-2xl sm:rounded-3xl bg-[#F2E8DA]/75 hover:bg-[#FFFFFF] border border-[#3B2418]/10 hover:border-[#3B2418]/25 p-4 sm:p-6 flex flex-col justify-between min-h-[215px] sm:min-h-[260px] shadow-[0_8px_24px_rgba(59,36,24,0.04)] hover:shadow-[0_18px_40px_rgba(59,36,24,0.1)] hover:-translate-y-1 transition-all duration-300"
                >
                  <div>
                    {/* Top Row: Index + Icon */}
                    <div className="flex items-center justify-between gap-1 mb-3.5 sm:mb-6">
                      <span className="text-[10px] sm:text-xs font-mono font-bold tracking-wider sm:tracking-widest text-[#3B2418]/45 truncate">
                        {item.index} &bull; {item.pillar.toUpperCase()}
                      </span>
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-[#FFFFFF] group-hover:bg-[#3B2418] border border-[#3B2418]/10 flex items-center justify-center shrink-0 transition-colors duration-300">
                        <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#3B2418] group-hover:text-[#8EC5FF] transition-colors duration-300" />
                      </div>
                    </div>

                    {/* Tag Pill */}
                    <span className="inline-block px-2 sm:px-2.5 py-0.5 rounded-full bg-[#8EC5FF]/25 text-[#3B2418] text-[9px] sm:text-[10px] font-bold uppercase tracking-wider mb-2">
                      {item.tag}
                    </span>

                    <h3 className="text-sm sm:text-lg font-black uppercase tracking-tight text-[#3B2418] mb-1.5 sm:mb-2 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-[11px] sm:text-[13px] text-[#3B2418]/75 leading-relaxed font-semibold line-clamp-4 sm:line-clamp-none">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom CTA Row */}
                  <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-[#3B2418]/10 flex items-center justify-between text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#3B2418]">
                    <span>{item.cta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8EC5FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          PHASE 3: FEATURED MARKETPLACE & CATEGORIES
      ===================================================================== */}
      <section className="relative w-full bg-[#F2E8DA] py-16 sm:py-24 px-4 sm:px-6 md:px-10 pb-28 lg:pb-24 border-t border-[#3B2418]/10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FBF8F4] border border-[#3B2418]/10 text-[11px] font-bold tracking-[0.24em] uppercase text-[#3B2418] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8EC5FF]" />
                <span>02 &bull; CREATIVE MARKETPLACE</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-[2.5rem] font-black uppercase tracking-tight text-[#3B2418] leading-tight">
                Curated Supplies &amp;{" "}
                <span className="text-[#8EC5FF]">Kits.</span>
              </h2>
            </div>

            <Link
              href="/shop"
              className="w-fit inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3B2418] hover:bg-[#8EC5FF] text-[#FFFFFF] hover:text-[#3B2418] text-xs font-extrabold uppercase tracking-wider transition-all duration-200 shadow-sm group"
            >
              <span>View All Products</span>
              <ArrowUpRight className="w-4 h-4 text-[#8EC5FF] group-hover:text-[#3B2418] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </Link>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="w-full overflow-x-auto no-scrollbar pb-2 mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-2 whitespace-nowrap">
              {MARKETPLACE_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#3B2418] text-[#FFFFFF] shadow-sm"
                        : "bg-[#FBF8F4] text-[#3B2418] border border-[#3B2418]/12 hover:bg-[#FFFFFF]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2-Per-Line Mobile / 4-Per-Line Desktop Product Grid (Custom Hybrid Model) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {filteredProducts.map((product) => {
              const isSaved = savedIds.includes(product.id);
              return (
                <div
                  key={product.id}
                  className="group relative w-full overflow-hidden flex flex-col rounded-[28px] sm:rounded-[42px] border-[3px] border-white shadow-[0_8px_20px_rgba(59,36,24,0.10)] hover:-translate-y-1.5 transition-all duration-300"
                >
                  {/* Top Full-Bleed Image (4/5) + Deep Espresso Gradient Overlay */}
                  <div className="relative w-full aspect-[4/5] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Gradient Overlay (#3B2418 at 95%) */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(59, 36, 24, 0.95) 0%, rgba(59, 36, 24, 0.33) 48%, transparent 100%)",
                      }}
                    />

                    {/* Top-Right Price Pill + Wishlist Heart */}
                    <div className="absolute top-0 inset-x-0 p-3 sm:p-[20px] flex items-center justify-end gap-1.5 z-10">
                      <span className="px-2.5 sm:px-3 py-1 rounded-full bg-[#3B2418] text-[#FFFFFF] text-[10px] sm:text-[11px] font-black shadow-sm backdrop-blur-md">
                        ₹{product.price}
                      </span>

                      <button
                        type="button"
                        onClick={() => toggleSave(product.id)}
                        aria-label={`Save ${product.title}`}
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/85 backdrop-blur-md border border-white flex items-center justify-center text-[#3B2418] cursor-pointer transition-transform active:scale-90"
                      >
                        <Heart
                          className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                            isSaved ? "fill-[#8EC5FF] text-[#3B2418]" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {/* Bottom Overlay Text */}
                    <div className="absolute inset-x-0 bottom-0 p-3 sm:p-[20px] z-10 text-left">
                      <div className="text-[9px] sm:text-[10px] font-bold tracking-[0.2em] uppercase text-[#8EC5FF] mb-1 truncate">
                        {product.category}
                      </div>

                      <h3 className="text-xs sm:text-xl font-black tracking-wide uppercase leading-tight text-[#FFFFFF] line-clamp-2">
                        {product.title}
                      </h3>
                    </div>
                  </div>

                  {/* Integrated 50/50 Split Footer (Save | Add to Bag) */}
                  <div className="grid grid-cols-2 border-t border-[#3B2418]/12 text-[10px] sm:text-xs font-extrabold uppercase">
                    <button
                      type="button"
                      onClick={() => toggleSave(product.id)}
                      className="py-2.5 sm:py-3 bg-[#FBF8F4] hover:bg-white flex items-center justify-center gap-1.5 transition-colors border-r border-[#3B2418]/12 text-[#3B2418] cursor-pointer"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${
                          isSaved ? "fill-[#8EC5FF] text-[#3B2418]" : ""
                        }`}
                      />
                      <span>{isSaved ? "Saved" : "Save"}</span>
                    </button>
                    <Link
                      href="/shop"
                      className="py-2.5 sm:py-3 bg-[#3B2418] hover:bg-[#8EC5FF] text-[#FFFFFF] hover:text-[#3B2418] flex items-center justify-center transition-colors"
                    >
                      <span>Add Bag</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
