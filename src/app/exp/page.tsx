"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { 
  FlaskConical, 
  Sparkles, 
  Sliders, 
  Copy, 
  Check, 
  Type, 
  Layers, 
  Palette, 
  ArrowRight,
  Eye,
  RotateCcw,
  Menu,
  X,
  Compass,
  ShoppingBag,
  Heart,
  User,
  Search,
  Grid,
  ChevronRight,
  ExternalLink
} from "lucide-react";

export default function ExperimentPage() {
  const [customText, setCustomText] = useState("THE G COLLECTION");
  const [badgeBg, setBadgeBg] = useState<"brown" | "blue" | "cream" | "gold">("brown");
  const [badgeText, setBadgeText] = useState<"cream" | "blue" | "brown" | "white">("cream");
  const [badgeShape, setBadgeShape] = useState<"rounded" | "square" | "pill">("rounded");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Hamburger Menu Experiment States
  const [activeDrawer, setActiveDrawer] = useState<null | "drawer-editorial" | "drawer-cinematic" | "drawer-bottom" | "drawer-capsule">(null);
  
  // Independent trigger toggle states for button demo
  const [t1Open, setT1Open] = useState(false);
  const [t2Open, setT2Open] = useState(false);
  const [t3Open, setT3Open] = useState(false);
  const [t4Open, setT4Open] = useState(false);
  const [t5Open, setT5Open] = useState(false);

  const copyCode = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const getBadgeClasses = () => {
    let bg = "bg-[#3B2418]";
    if (badgeBg === "blue") bg = "bg-[#8EC5FF]";
    if (badgeBg === "cream") bg = "bg-[#FAF5EE] border border-[#3B2418]/20";
    if (badgeBg === "gold") bg = "bg-[#C88A4B]";

    let txt = "text-[#FAF5EE]";
    if (badgeText === "blue") txt = "text-[#8EC5FF]";
    if (badgeText === "brown") txt = "text-[#3B2418]";
    if (badgeText === "white") txt = "text-white";

    let radius = "rounded-lg";
    if (badgeShape === "square") radius = "rounded-none";
    if (badgeShape === "pill") radius = "rounded-full px-3";

    return `${bg} ${txt} ${radius}`;
  };

  const navLinks = [
    { name: "home", label: "HOME", href: "/", index: "01", sub: "Frontpage & Atelier" },
    { name: "shop", label: "SHOP", href: "/shop", index: "02", sub: "Complete Catalogue", tag: "6 Categories" },
    { name: "my order", label: "MY ORDER", href: "/my-order", index: "03", sub: "Track Delivery Status" },
    { name: "about us", label: "ABOUT US", href: "/about", index: "04", sub: "Craft Roots & Story" },
    { name: "contact us", label: "CONTACT US", href: "/contact", index: "05", sub: "Care & Inquiries" },
  ];

  const quickCategories = [
    { name: "Art & Craft", href: "/shop" },
    { name: "Stationery", href: "/shop" },
    { name: "DIY Kits", href: "/shop" },
    { name: "Gift Boxes", href: "/shop" },
  ];

  return (
    <div className="relative min-h-[100svh] w-full bg-[#F2E8DA] text-[#3B2418] flex flex-col justify-between selection:bg-[#8EC5FF] selection:text-[#3B2418]">
      {/* Floating Capsule Navbar */}
      <Navbar />

      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
        <div 
          className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full blur-[120px] opacity-35"
          style={{
            background: "radial-gradient(ellipse at center, rgba(230, 180, 120, 0.45) 0%, rgba(142, 197, 255, 0.2) 60%, transparent 80%)"
          }}
        />
        <div 
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: "radial-gradient(#3B2418 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      {/* Main Content Stage */}
      <main className="relative z-10 flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 pt-28 sm:pt-36 pb-20">
        
        {/* Header Tag & Title */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-[#3B2418]/10 shadow-2xs text-[11px] font-mono tracking-[0.2em] uppercase text-[#3B2418]/80 mb-3">
            <FlaskConical className="w-3.5 h-3.5 text-[#C88A4B]" />
            <span>ATELIER LAB &bull; EXPERIMENTS (/EXP)</span>
          </div>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-[#3B2418]">
            Brand & Design Playground
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[#3B2418]/70 max-w-lg mx-auto">
            Test and preview typography, hamburger menus, navigation drawer patterns, and component variations in real time.
          </p>
        </div>

        {/* =========================================================================
            SECTION 1: HAMBURGER MENUS & DRAWER PATTERNS (NEW)
        ========================================================================= */}
        <section className="bg-white/75 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/80 shadow-[0_12px_40px_rgba(59,36,24,0.06)] mb-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#3B2418]/10 mb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#3B2418] text-[#FAF5EE] flex items-center justify-center font-bold text-sm">
                01
              </div>
              <div>
                <h2 className="font-black text-lg sm:text-xl uppercase tracking-tight text-[#3B2418]">
                  Hamburger Menus & Drawer Patterns
                </h2>
                <p className="text-xs text-[#3B2418]/60">
                  Interactive toggle triggers and 4 full drawer experiences (click to test live)
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8EC5FF]/25 border border-[#8EC5FF]/60 text-[#3B2418] text-[10px] font-mono font-bold uppercase tracking-wider">
              <span>LIVE TESTABLE</span>
              <Sparkles className="w-3 h-3 text-[#3B2418]" />
            </div>
          </div>

          {/* Part A: 5 Distinct Hamburger Trigger Button Styles */}
          <div className="mb-8">
            <h3 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#3B2418]/60 mb-4">
              Part A &bull; Interactive Trigger Button Styles (Click to toggle)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              
              {/* Trigger 1: Morphing Triple Line */}
              <div className="p-4 rounded-2xl bg-[#FAF5EE] border border-[#3B2418]/10 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold text-[#3B2418]/60 uppercase">01 &bull; Morphing Triple Line</span>
                  <span className="text-[9px] font-mono text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded font-bold">
                    {t1Open ? "OPEN (X)" : "CLOSED"}
                  </span>
                </div>
                <div className="flex items-center justify-center py-4">
                  <button
                    onClick={() => setT1Open(!t1Open)}
                    aria-label="Toggle menu"
                    className="w-12 h-12 rounded-full bg-white border border-[#3B2418]/15 shadow-sm flex flex-col items-center justify-center gap-1.5 relative group hover:border-[#3B2418] transition-all cursor-pointer"
                  >
                    <span className={`w-5 h-0.5 bg-[#3B2418] rounded-full transition-all duration-300 ${t1Open ? "rotate-45 translate-y-2" : ""}`} />
                    <span className={`w-5 h-0.5 bg-[#3B2418] rounded-full transition-all duration-300 ${t1Open ? "opacity-0 scale-0" : ""}`} />
                    <span className={`w-5 h-0.5 bg-[#3B2418] rounded-full transition-all duration-300 ${t1Open ? "-rotate-45 -translate-y-2" : ""}`} />
                  </button>
                </div>
                <p className="text-[10px] text-[#3B2418]/60 text-center mt-2">
                  Classic 3-line morphing smoothly into an X
                </p>
              </div>

              {/* Trigger 2: Asymmetrical Staggered Lines */}
              <div className="p-4 rounded-2xl bg-[#FAF5EE] border border-[#3B2418]/10 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold text-[#3B2418]/60 uppercase">02 &bull; Asymmetrical Stagger</span>
                  <span className="text-[9px] font-mono text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded font-bold">
                    {t2Open ? "OPEN (X)" : "CLOSED"}
                  </span>
                </div>
                <div className="flex items-center justify-center py-4">
                  <button
                    onClick={() => setT2Open(!t2Open)}
                    aria-label="Toggle menu"
                    className="w-12 h-12 rounded-full bg-white border border-[#3B2418]/15 shadow-sm flex flex-col items-start justify-center pl-3.5 gap-1.5 relative group hover:border-[#3B2418] transition-all cursor-pointer"
                  >
                    <span className={`h-0.5 bg-[#3B2418] rounded-full transition-all duration-300 ${t2Open ? "w-5 rotate-45 translate-y-2" : "w-5"}`} />
                    <span className={`h-0.5 bg-[#8EC5FF] rounded-full transition-all duration-300 ${t2Open ? "opacity-0" : "w-3"}`} />
                    <span className={`h-0.5 bg-[#3B2418] rounded-full transition-all duration-300 ${t2Open ? "w-5 -rotate-45 -translate-y-2" : "w-4"}`} />
                  </button>
                </div>
                <p className="text-[10px] text-[#3B2418]/60 text-center mt-2">
                  High-fashion editorial staggered bars with baby blue accent
                </p>
              </div>

              {/* Trigger 3: Capsule Pill with Label */}
              <div className="p-4 rounded-2xl bg-[#FAF5EE] border border-[#3B2418]/10 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold text-[#3B2418]/60 uppercase">03 &bull; Labeled Capsule Pill</span>
                  <span className="text-[9px] font-mono text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded font-bold">
                    {t3Open ? "OPEN (X)" : "CLOSED"}
                  </span>
                </div>
                <div className="flex items-center justify-center py-4">
                  <button
                    onClick={() => setT3Open(!t3Open)}
                    aria-label="Toggle menu"
                    className="h-10 px-4 rounded-full bg-white border border-[#3B2418]/15 shadow-sm flex items-center gap-2 hover:border-[#3B2418] transition-all cursor-pointer group"
                  >
                    <span className="text-xs font-bold font-mono tracking-wider text-[#3B2418]">
                      {t3Open ? "CLOSE" : "MENU"}
                    </span>
                    <div className="w-4 h-3 flex flex-col justify-between">
                      <span className={`w-full h-0.5 bg-[#3B2418] rounded-full transition-all duration-300 ${t3Open ? "rotate-45 translate-y-1.5" : ""}`} />
                      <span className={`w-full h-0.5 bg-[#3B2418] rounded-full transition-all duration-300 ${t3Open ? "-rotate-45 -translate-y-1" : ""}`} />
                    </div>
                  </button>
                </div>
                <p className="text-[10px] text-[#3B2418]/60 text-center mt-2">
                  Editorial capsule pill showing explicit text label
                </p>
              </div>

              {/* Trigger 4: Atelier Dot Matrix / Bento Grid */}
              <div className="p-4 rounded-2xl bg-[#FAF5EE] border border-[#3B2418]/10 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold text-[#3B2418]/60 uppercase">04 &bull; Bento Dot Matrix</span>
                  <span className="text-[9px] font-mono text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded font-bold">
                    {t4Open ? "OPEN (X)" : "CLOSED"}
                  </span>
                </div>
                <div className="flex items-center justify-center py-4">
                  <button
                    onClick={() => setT4Open(!t4Open)}
                    aria-label="Toggle menu"
                    className={`w-12 h-12 rounded-full bg-white border border-[#3B2418]/15 shadow-sm flex items-center justify-center transition-all duration-300 cursor-pointer ${t4Open ? "rotate-45 bg-[#3B2418] text-[#FAF5EE]" : "hover:border-[#3B2418]"}`}
                  >
                    <div className="grid grid-cols-2 gap-1">
                      <span className={`w-1.5 h-1.5 rounded-full ${t4Open ? "bg-[#8EC5FF]" : "bg-[#3B2418]"}`} />
                      <span className={`w-1.5 h-1.5 rounded-full ${t4Open ? "bg-white" : "bg-[#3B2418]"}`} />
                      <span className={`w-1.5 h-1.5 rounded-full ${t4Open ? "bg-white" : "bg-[#3B2418]"}`} />
                      <span className={`w-1.5 h-1.5 rounded-full ${t4Open ? "bg-[#8EC5FF]" : "bg-[#3B2418]"}`} />
                    </div>
                  </button>
                </div>
                <p className="text-[10px] text-[#3B2418]/60 text-center mt-2">
                  Modern gallery 4-dot matrix rotating 45&deg; into diamond
                </p>
              </div>

              {/* Trigger 5: Astrolabe Compass Dial Toggle */}
              <div className="p-4 rounded-2xl bg-[#FAF5EE] border border-[#3B2418]/10 flex flex-col justify-between sm:col-span-2 lg:col-span-1">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold text-[#3B2418]/60 uppercase">05 &bull; Astrolabe Compass</span>
                  <span className="text-[9px] font-mono text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded font-bold">
                    {t5Open ? "OPEN (X)" : "CLOSED"}
                  </span>
                </div>
                <div className="flex items-center justify-center py-4">
                  <button
                    onClick={() => setT5Open(!t5Open)}
                    aria-label="Toggle menu"
                    className={`w-12 h-12 rounded-full bg-white border border-[#3B2418]/15 shadow-sm flex items-center justify-center transition-all duration-500 cursor-pointer relative group ${t5Open ? "bg-[#3B2418] text-[#8EC5FF]" : "hover:border-[#C88A4B]"}`}
                  >
                    <Compass className={`w-5 h-5 transition-transform duration-500 ${t5Open ? "rotate-180 scale-110" : "group-hover:rotate-45"}`} />
                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#8EC5FF]" />
                  </button>
                </div>
                <p className="text-[10px] text-[#3B2418]/60 text-center mt-2">
                  Rotating drafting compass honoring Jaipur craft roots
                </p>
              </div>

            </div>
          </div>

          {/* Part B: 4 Full Mobile Menu Drawer Experiences */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#3B2418]/60 mb-4">
              Part B &bull; 4 Complete Drawer Experiences (Click &ldquo;Launch Drawer&rdquo; to test full interactive demo)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Drawer Style 1: Luxury Right Side Drawer */}
              <div className="p-5 rounded-2xl bg-white border-2 border-[#3B2418]/15 hover:border-[#3B2418] transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#3B2418] text-[#FAF5EE] uppercase">
                      STYLE 1 &bull; ACTIVE SYSTEM
                    </span>
                    <span className="text-[10px] font-mono text-[#3B2418]/50">Slide from Right</span>
                  </div>
                  <h4 className="text-sm font-black uppercase text-[#3B2418] mt-1">
                    Atelier Editorial Side Drawer
                  </h4>
                  <p className="text-xs text-[#3B2418]/70 mt-1">
                    Linen backdrop, numbered index chapters (01..05), quick category chips, social links & boutique hallmark.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#3B2418]/8 flex items-center justify-between">
                  <button
                    onClick={() => setActiveDrawer("drawer-editorial")}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#3B2418] text-[#FAF5EE] hover:bg-[#8EC5FF] hover:text-[#3B2418] font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-xs active:scale-95"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Launch Drawer</span>
                  </button>
                  <span className="text-[10px] font-mono text-[#3B2418]/50">Standard Luxury</span>
                </div>
              </div>

              {/* Drawer Style 2: Fullscreen Cinematic Wash */}
              <div className="p-5 rounded-2xl bg-white border border-[#3B2418]/15 hover:border-[#8EC5FF] transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#8EC5FF] text-[#3B2418] uppercase">
                      STYLE 2 &bull; CINEMATIC
                    </span>
                    <span className="text-[10px] font-mono text-[#3B2418]/50">Fullscreen Wash</span>
                  </div>
                  <h4 className="text-sm font-black uppercase text-[#3B2418] mt-1">
                    Oversized Atelier Curtain Overlay
                  </h4>
                  <p className="text-xs text-[#3B2418]/70 mt-1">
                    Dramatic high-fashion takeover, oversized serif typography with hover lines, brand manifesto, and dual-column navigation.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#3B2418]/8 flex items-center justify-between">
                  <button
                    onClick={() => setActiveDrawer("drawer-cinematic")}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#3B2418] text-[#FAF5EE] hover:bg-[#8EC5FF] hover:text-[#3B2418] font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-xs active:scale-95"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Launch Drawer</span>
                  </button>
                  <span className="text-[10px] font-mono text-[#3B2418]/50">Dior / Celine Vibe</span>
                </div>
              </div>

              {/* Drawer Style 3: Native Mobile Bottom Sheet */}
              <div className="p-5 rounded-2xl bg-white border border-[#3B2418]/15 hover:border-[#C88A4B] transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#C88A4B] text-white uppercase">
                      STYLE 3 &bull; APP-LIKE
                    </span>
                    <span className="text-[10px] font-mono text-[#3B2418]/50">Bottom Sheet</span>
                  </div>
                  <h4 className="text-sm font-black uppercase text-[#3B2418] mt-1">
                    Curved Bottom Action Sheet
                  </h4>
                  <p className="text-xs text-[#3B2418]/70 mt-1">
                    Glides up from the bottom with pill grab-handle, thumb-friendly touch targets, instant search bar, and grid category shortcuts.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#3B2418]/8 flex items-center justify-between">
                  <button
                    onClick={() => setActiveDrawer("drawer-bottom")}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#3B2418] text-[#FAF5EE] hover:bg-[#8EC5FF] hover:text-[#3B2418] font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-xs active:scale-95"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Launch Drawer</span>
                  </button>
                  <span className="text-[10px] font-mono text-[#3B2418]/50">Mobile Native</span>
                </div>
              </div>

              {/* Drawer Style 4: Dynamic Floating Mega-Capsule */}
              <div className="p-5 rounded-2xl bg-white border border-[#3B2418]/15 hover:border-[#3B2418] transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 uppercase">
                      STYLE 4 &bull; ISLAND
                    </span>
                    <span className="text-[10px] font-mono text-[#3B2418]/50">Floating Dropdown</span>
                  </div>
                  <h4 className="text-sm font-black uppercase text-[#3B2418] mt-1">
                    Dynamic Island Floating Mega-Menu
                  </h4>
                  <p className="text-xs text-[#3B2418]/70 mt-1">
                    Expands directly from the top capsule pill, keeping the website visible below while offering compact glassmorphic navigation.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#3B2418]/8 flex items-center justify-between">
                  <button
                    onClick={() => setActiveDrawer("drawer-capsule")}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#3B2418] text-[#FAF5EE] hover:bg-[#8EC5FF] hover:text-[#3B2418] font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-xs active:scale-95"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Launch Drawer</span>
                  </button>
                  <span className="text-[10px] font-mono text-[#3B2418]/50">Compact Capsule</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 2: "THE G COLLECTION" LIVE EXPERIMENT LAB
        ========================================================================= */}
        <section className="bg-white/75 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/80 shadow-[0_12px_40px_rgba(59,36,24,0.06)] mb-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#3B2418]/10 mb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#3B2418] text-[#FAF5EE] flex items-center justify-center font-bold text-sm">
                02
              </div>
              <div>
                <h2 className="font-black text-lg sm:text-xl uppercase tracking-tight text-[#3B2418]">
                  Hero Heading Variations
                </h2>
                <p className="text-xs text-[#3B2418]/60">
                  Comparing font families, &apos;G&apos; badges, and styling for the brand title
                </p>
              </div>
            </div>

            {/* Quick Reset */}
            <button
              onClick={() => {
                setCustomText("THE G COLLECTION");
                setBadgeBg("brown");
                setBadgeText("cream");
                setBadgeShape("rounded");
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF5EE] hover:bg-white text-[11px] font-bold text-[#3B2418] border border-[#3B2418]/12 shadow-2xs transition-all active:scale-95"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Defaults</span>
            </button>
          </div>

          {/* 5 Distinct Stylistic Variants */}
          <div className="space-y-6">

            {/* VARIANT D: Druk Wide (ACTIVE ON HOMEPAGE) */}
            <div className="p-6 rounded-2xl bg-white border-2 border-[#3B2418] shadow-sm relative group">
              <div className="flex items-center justify-between mb-3">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#3B2418] text-[#FAF5EE] text-[9px] font-mono font-bold uppercase tracking-wider">
                  <span>ACTIVE ON HOMEPAGE</span>
                  <Check className="w-3 h-3 text-[#8EC5FF]" />
                </div>
                <span className="text-[10px] font-mono text-[#3B2418]/50 uppercase">
                  Font: Druk Wide Bold
                </span>
              </div>

              <div className="py-4 text-center overflow-x-auto">
                <div className="font-druk-wide text-xl sm:text-2xl md:text-3xl text-[#3B2418] leading-none whitespace-nowrap">
                  THE <span className="bg-[#3B2418] text-[#8EC5FF] px-2 py-0.5 rounded-sm">G</span> COLLECTION
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-[#3B2418]/8 flex items-center justify-between text-xs text-[#3B2418]/60">
                <span>Streetwear meets luxury atelier aesthetics</span>
                <button
                  onClick={() => copyCode('<h1 className="font-druk-wide text-2xl md:text-3xl text-[#3B2418]">THE <span className="bg-[#3B2418] text-[#8EC5FF] px-2 py-0.5 rounded-sm">G</span> COLLECTION</h1>', 4)}
                  className="inline-flex items-center gap-1 text-[10px] font-mono hover:text-[#3B2418] font-bold cursor-pointer"
                >
                  {copiedIndex === 4 ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedIndex === 4 ? "Copied!" : "Copy JSX"}</span>
                </button>
              </div>
            </div>

            {/* VARIANT 1: Heavyweight Headline Sans + Brown Box */}
            <div className="p-6 rounded-2xl bg-white border border-[#3B2418]/12 shadow-2xs hover:border-[#3B2418] transition-all relative">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-[#3B2418]/60">
                  VARIANT A &bull; BOLD HEADLINE SANS
                </span>
                <span className="text-[10px] font-mono text-[#3B2418]/50 uppercase">
                  Font: Sans Font-Black
                </span>
              </div>

              <div className="py-4 text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-[#3B2418] leading-none flex items-center justify-center flex-wrap gap-2">
                  <span>THE</span>
                  <span className={`inline-flex items-center justify-center px-2.5 py-1 shadow-sm transform -rotate-1 ${getBadgeClasses()}`}>
                    G
                  </span>
                  <span>COLLECTION</span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-[#3B2418]/8 flex items-center justify-between text-xs text-[#3B2418]/60">
                <span>Clean, bold, modern, matches &quot;DISCOVER MORE. CREATE MORE.&quot;</span>
                <button
                  onClick={() => copyCode('<h1 className="text-xl sm:text-3xl md:text-4xl font-black uppercase text-[#3B2418]">THE <span className="bg-[#3B2418] text-[#FAF5EE] px-2 py-0.5 rounded-md">G</span> COLLECTION</h1>', 1)}
                  className="inline-flex items-center gap-1 text-[10px] font-mono hover:text-[#3B2418] font-bold cursor-pointer"
                >
                  {copiedIndex === 1 ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedIndex === 1 ? "Copied!" : "Copy JSX"}</span>
                </button>
              </div>
            </div>

            {/* VARIANT 3: Luxury Didot Serif with Gilded Baseline */}
            <div className="p-6 rounded-2xl bg-white border border-[#3B2418]/12 shadow-2xs hover:border-[#C88A4B] transition-all relative">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-[#3B2418]/60">
                  VARIANT C &bull; LUXURY DIDOT SERIF
                </span>
                <span className="text-[10px] font-mono text-[#3B2418]/50 uppercase">
                  Font: Bodoni / Didot / Playfair
                </span>
              </div>

              <div className="py-4 text-center">
                <div className="font-luxury-brand text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-bold uppercase tracking-[0.22em] text-[#3B2418] leading-none">
                  THE <span className="text-[#8EC5FF] font-black">G</span> COLLECTION
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-[#3B2418]/8 flex items-center justify-between text-xs text-[#3B2418]/60">
                <span>High-fashion atelier feel with wide letter kerning</span>
                <button
                  onClick={() => copyCode('<h1 className="font-luxury-brand text-3xl md:text-4xl font-bold uppercase tracking-[0.22em] text-[#3B2418]">THE <span className="text-[#8EC5FF]">G</span> COLLECTION</h1>', 3)}
                  className="inline-flex items-center gap-1 text-[10px] font-mono hover:text-[#3B2418] font-bold cursor-pointer"
                >
                  {copiedIndex === 3 ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedIndex === 3 ? "Copied!" : "Copy JSX"}</span>
                </button>
              </div>
            </div>

          </div>
        </section>

        {/* =========================================================================
            SECTION 3: BRAND COLOR SWATCH LABORATORY
        ========================================================================= */}
        <section className="bg-white/75 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/80 shadow-[0_12px_40px_rgba(59,36,24,0.06)] mb-10">
          <div className="flex items-center gap-2.5 pb-6 border-b border-[#3B2418]/10 mb-6">
            <div className="w-9 h-9 rounded-xl bg-[#3B2418] text-[#FAF5EE] flex items-center justify-center font-bold text-sm">
              03
            </div>
            <div>
              <h2 className="font-black text-lg sm:text-xl uppercase tracking-tight text-[#3B2418]">
                Official Brand Color Palette
              </h2>
              <p className="text-xs text-[#3B2418]/60">
                Click any swatch to copy its HEX value
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
            {[
              { name: "Cream Canvas", hex: "#F2E8DA", desc: "Main Background", textDark: true },
              { name: "Deep Espresso", hex: "#3B2418", desc: "Primary Brand Brown", textDark: false },
              { name: "Soft Linen", hex: "#FAF5EE", desc: "Cards & Surfaces", textDark: true },
              { name: "Baby Blue", hex: "#8EC5FF", desc: "Primary Accent", textDark: true },
              { name: "Artisan Bronze", hex: "#C88A4B", desc: "Drafting & Borders", textDark: false },
            ].map((swatch, idx) => (
              <button
                key={swatch.hex}
                onClick={() => copyCode(swatch.hex, 100 + idx)}
                className="group p-3 rounded-2xl bg-white border border-[#3B2418]/10 hover:border-[#3B2418]/30 transition-all text-left shadow-2xs hover:scale-102 active:scale-98 cursor-pointer"
              >
                <div 
                  className="w-full h-16 rounded-xl mb-2.5 border border-[#3B2418]/10 flex items-center justify-center relative shadow-inner"
                  style={{ backgroundColor: swatch.hex }}
                >
                  <span className={`text-[10px] font-mono font-bold opacity-0 group-hover:opacity-100 transition-opacity ${swatch.textDark ? "text-[#3B2418]" : "text-white"}`}>
                    {copiedIndex === 100 + idx ? "COPIED!" : "COPY"}
                  </span>
                </div>
                <h4 className="font-bold text-xs text-[#3B2418] leading-tight">
                  {swatch.name}
                </h4>
                <span className="block font-mono text-[10px] text-[#3B2418]/50 mt-0.5">
                  {swatch.hex}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Quick Navigation Footer */}
        <div className="flex items-center justify-between text-xs text-[#3B2418]/60 pt-4 border-t border-[#3B2418]/10">
          <Link href="/" className="inline-flex items-center gap-1 font-bold hover:text-[#3B2418]">
            <span>&larr; Return to Homepage</span>
          </Link>
          <span className="font-mono text-[10px]">G COLLECTION &bull; EXPERIMENT LAB</span>
        </div>

      </main>

      {/* =========================================================================
          LIVE DRAWER EXPERIMENT 1: LUXURY EDITORIAL RIGHT DRAWER (STYLE 1)
      ========================================================================= */}
      {activeDrawer === "drawer-editorial" && (
        <div className="fixed inset-0 z-50">
          <div
            onClick={() => setActiveDrawer(null)}
            className="fixed inset-0 bg-[#2A160C]/60 backdrop-blur-sm transition-opacity"
          />
          <div className="fixed top-0 right-0 bottom-0 w-[88vw] max-w-[380px] bg-[#FAF5EE] text-[#3B2418] z-50 shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300 rounded-l-3xl border-l border-[#3B2418]/15">
            <div className="p-6">
              <div className="flex items-center justify-between pb-5 border-b border-[#3B2418]/10">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#3B2418] text-[#FAF5EE] flex items-center justify-center font-bold text-xs">
                    G
                  </div>
                  <div>
                    <h3 className="font-bold text-xs uppercase tracking-wider text-[#3B2418]">EDITORIAL DRAWER</h3>
                    <span className="text-[10px] font-mono text-[#3B2418]/50">STYLE 01 PREVIEW</span>
                  </div>
                </div>
                <button
                  onClick={() => setActiveDrawer(null)}
                  className="w-8 h-8 rounded-full bg-[#3B2418]/8 flex items-center justify-center hover:bg-[#3B2418] hover:text-[#FAF5EE] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-[#3B2418]/5 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#3B2418]/40 font-bold">{link.index}</span>
                      <span className="font-black text-sm uppercase text-[#3B2418] group-hover:text-[#8EC5FF] transition-colors">
                        {link.label}
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#3B2418]/30 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="p-6 border-t border-[#3B2418]/10 bg-white/50">
              <button
                onClick={() => setActiveDrawer(null)}
                className="w-full py-3 rounded-xl bg-[#3B2418] text-[#FAF5EE] font-bold text-xs uppercase tracking-wider text-center"
              >
                Close Drawer Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          LIVE DRAWER EXPERIMENT 2: FULLSCREEN CINEMATIC WASH (STYLE 2)
      ========================================================================= */}
      {activeDrawer === "drawer-cinematic" && (
        <div className="fixed inset-0 z-50 bg-[#F2E8DA]/95 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-12 animate-in fade-in duration-300">
          <div className="flex items-center justify-between pb-6 border-b border-[#3B2418]/15">
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-[#3B2418]/70 font-bold">
              CINEMATIC FULLSCREEN TAKEOVER &bull; STYLE 02
            </span>
            <button
              onClick={() => setActiveDrawer(null)}
              className="w-10 h-10 rounded-full bg-[#3B2418] text-[#FAF5EE] flex items-center justify-center hover:bg-[#8EC5FF] hover:text-[#3B2418] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="my-auto py-8 text-center max-w-xl mx-auto space-y-4">
            {["HOME", "COLLECTION", "ARCHIVE ORDER", "ATELIER STORY", "CONCIERGE"].map((name, i) => (
              <div key={name} className="group cursor-pointer">
                <span className="font-luxury-brand text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-[0.14em] text-[#3B2418] group-hover:text-[#8EC5FF] transition-colors inline-block relative">
                  {name}
                  <span className="block h-0.5 w-0 group-hover:w-full bg-[#8EC5FF] transition-all duration-300 mx-auto mt-1" />
                </span>
              </div>
            ))}
          </div>

          <div className="text-center pt-6 border-t border-[#3B2418]/15">
            <button
              onClick={() => setActiveDrawer(null)}
              className="px-6 py-2.5 rounded-full bg-[#3B2418] text-[#FAF5EE] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#8EC5FF] hover:text-[#3B2418] transition-colors"
            >
              Exit Fullscreen Preview
            </button>
          </div>
        </div>
      )}

      {/* =========================================================================
          LIVE DRAWER EXPERIMENT 3: CURVED BOTTOM ACTION SHEET (STYLE 3)
      ========================================================================= */}
      {activeDrawer === "drawer-bottom" && (
        <div className="fixed inset-0 z-50">
          <div
            onClick={() => setActiveDrawer(null)}
            className="fixed inset-0 bg-[#2A160C]/60 backdrop-blur-sm transition-opacity"
          />
          <div className="fixed left-0 right-0 bottom-0 bg-[#FAF5EE] text-[#3B2418] z-50 rounded-t-3xl shadow-2xl p-6 sm:p-8 max-w-2xl mx-auto border-t border-[#3B2418]/15 animate-in slide-in-from-bottom duration-300">
            {/* Sheet Grab Handle */}
            <div className="w-12 h-1.5 rounded-full bg-[#3B2418]/20 mx-auto mb-5" />

            <div className="flex items-center justify-between pb-4 border-b border-[#3B2418]/10 mb-5">
              <div>
                <h3 className="font-black text-base uppercase text-[#3B2418]">Bottom Action Sheet</h3>
                <span className="text-[10px] font-mono text-[#3B2418]/50">STYLE 03 &bull; MOBILE-NATIVE</span>
              </div>
              <button
                onClick={() => setActiveDrawer(null)}
                className="w-8 h-8 rounded-full bg-[#3B2418]/8 flex items-center justify-center hover:bg-[#3B2418] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Category Grid */}
            <div className="grid grid-cols-2 gap-2.5 mb-5">
              {quickCategories.map((c) => (
                <div key={c.name} className="p-3 rounded-xl bg-white border border-[#3B2418]/10 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#3B2418]">{c.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#3B2418]/40" />
                </div>
              ))}
            </div>

            <button
              onClick={() => setActiveDrawer(null)}
              className="w-full py-3 rounded-xl bg-[#3B2418] text-[#FAF5EE] font-bold text-xs uppercase tracking-wider text-center"
            >
              Dismiss Sheet
            </button>
          </div>
        </div>
      )}

      {/* =========================================================================
          LIVE DRAWER EXPERIMENT 4: FLOATING MEGA-CAPSULE ISLAND (STYLE 4)
      ========================================================================= */}
      {activeDrawer === "drawer-capsule" && (
        <div className="fixed inset-0 z-50">
          <div
            onClick={() => setActiveDrawer(null)}
            className="fixed inset-0 bg-[#2A160C]/40 backdrop-blur-xs"
          />
          <div className="fixed top-18 sm:top-24 left-4 right-4 sm:left-1/2 sm:-translate-x-1/2 sm:max-w-md bg-white/95 backdrop-blur-2xl text-[#3B2418] rounded-3xl shadow-2xl p-6 border border-white/80 ring-1 ring-[#3B2418]/10 z-50 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-[#3B2418]/10 mb-4">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#3B2418]/60">
                DYNAMIC ISLAND CAPSULE &bull; STYLE 04
              </span>
              <button
                onClick={() => setActiveDrawer(null)}
                className="w-7 h-7 rounded-full bg-[#3B2418]/8 flex items-center justify-center hover:bg-[#3B2418] hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-1.5">
              {navLinks.map((l) => (
                <Link
                  key={l.name}
                  href={l.href}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#3B2418]/5 transition-colors"
                >
                  <span className="font-bold text-xs uppercase tracking-wider text-[#3B2418]">{l.label}</span>
                  <span className="text-[10px] font-mono text-[#3B2418]/40">{l.sub}</span>
                </Link>
              ))}
            </div>

            <button
              onClick={() => setActiveDrawer(null)}
              className="mt-4 w-full py-2.5 rounded-xl bg-[#3B2418] text-[#FAF5EE] font-bold text-xs uppercase tracking-wider"
            >
              Close Capsule
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
