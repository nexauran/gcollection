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
  RotateCcw
} from "lucide-react";

export default function ExperimentPage() {
  const [customText, setCustomText] = useState("THE G COLLECTION");
  const [badgeBg, setBadgeBg] = useState<"brown" | "blue" | "cream" | "gold">("brown");
  const [badgeText, setBadgeText] = useState<"cream" | "blue" | "brown" | "white">("cream");
  const [badgeShape, setBadgeShape] = useState<"rounded" | "square" | "pill">("rounded");
  const [fontSize, setFontSize] = useState<number>(36);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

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
            Test and preview typography, badges, color palettes, and component variations in real time without impacting production pages.
          </p>
        </div>

        {/* =========================================================================
            SECTION 1: "THE G COLLECTION" LIVE EXPERIMENT LAB
        ========================================================================= */}
        <section className="bg-white/75 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/80 shadow-[0_12px_40px_rgba(59,36,24,0.06)] mb-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#3B2418]/10 mb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#3B2418] text-[#FAF5EE] flex items-center justify-center font-bold text-sm">
                01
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
                setFontSize(36);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF5EE] hover:bg-white text-[11px] font-bold text-[#3B2418] border border-[#3B2418]/12 shadow-2xs transition-all active:scale-95"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Defaults</span>
            </button>
          </div>

          {/* Interactive Live Control Bar */}
          <div className="bg-[#FAF5EE]/90 rounded-2xl p-4 sm:p-5 border border-[#3B2418]/10 mb-8 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#3B2418]/70 mb-2">
              <Sliders className="w-3.5 h-3.5 text-[#C88A4B]" />
              <span>Interactive Controls</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Custom Text Input */}
              <div>
                <label className="block text-[10px] font-mono tracking-wider text-[#3B2418]/60 uppercase mb-1">
                  Custom Preview Text
                </label>
                <input
                  type="text"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#3B2418]/15 text-xs font-bold text-[#3B2418] focus:outline-none focus:ring-2 focus:ring-[#8EC5FF]"
                />
              </div>

              {/* Badge Background Color */}
              <div>
                <label className="block text-[10px] font-mono tracking-wider text-[#3B2418]/60 uppercase mb-1">
                  &apos;G&apos; Badge Background
                </label>
                <div className="flex gap-1.5">
                  {[
                    { id: "brown", label: "Brown", bg: "bg-[#3B2418]" },
                    { id: "blue", label: "Blue", bg: "bg-[#8EC5FF]" },
                    { id: "cream", label: "Cream", bg: "bg-[#FAF5EE] border border-[#3B2418]/20" },
                    { id: "gold", label: "Gold", bg: "bg-[#C88A4B]" },
                  ].map((b) => (
                    <button
                      key={b.id}
                      onClick={() => setBadgeBg(b.id as any)}
                      className={`flex-1 py-1.5 px-2 rounded-lg text-[10px] font-bold uppercase transition-all ${
                        badgeBg === b.id
                          ? "ring-2 ring-[#3B2418] shadow-xs font-black"
                          : "opacity-75 hover:opacity-100"
                      } ${b.bg} ${b.id === "cream" ? "text-[#3B2418]" : "text-white"}`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Badge Shape */}
              <div>
                <label className="block text-[10px] font-mono tracking-wider text-[#3B2418]/60 uppercase mb-1">
                  &apos;G&apos; Badge Shape
                </label>
                <div className="flex gap-1.5">
                  {[
                    { id: "rounded", label: "Rounded" },
                    { id: "square", label: "Square" },
                    { id: "pill", label: "Pill" },
                  ].map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setBadgeShape(s.id as any)}
                      className={`flex-1 py-1.5 px-2 rounded-lg text-[10px] font-bold uppercase transition-all border ${
                        badgeShape === s.id
                          ? "bg-[#3B2418] text-[#FAF5EE] border-[#3B2418]"
                          : "bg-white text-[#3B2418] border-[#3B2418]/15 hover:bg-[#FAF5EE]"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 5 Distinct Stylistic Variants */}
          <div className="space-y-6">

            {/* VARIANT 1: Heavyweight Headline Sans + Brown Box (ACTIVE ON HOMEPAGE) */}
            <div className="p-6 rounded-2xl bg-white border-2 border-[#3B2418] shadow-sm relative group">
              <div className="flex items-center justify-between mb-3">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#3B2418] text-[#FAF5EE] text-[9px] font-mono font-bold uppercase tracking-wider">
                  <span>ACTIVE ON HOMEPAGE</span>
                  <Check className="w-3 h-3 text-[#8EC5FF]" />
                </div>
                <span className="text-[10px] font-mono text-[#3B2418]/50 uppercase">
                  Font: Default Sans (Font-Black)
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
                  className="inline-flex items-center gap-1 text-[10px] font-mono hover:text-[#3B2418] font-bold"
                >
                  {copiedIndex === 1 ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedIndex === 1 ? "Copied!" : "Copy JSX"}</span>
                </button>
              </div>
            </div>

            {/* VARIANT 2: Heavyweight Sans + Baby Blue Box with Brown G */}
            <div className="p-6 rounded-2xl bg-white border border-[#3B2418]/12 shadow-2xs hover:border-[#8EC5FF] transition-all relative">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-[#3B2418]/60">
                  VARIANT B &bull; BABY BLUE BADGE
                </span>
                <span className="text-[10px] font-mono text-[#3B2418]/50 uppercase">
                  Font: Sans Bold + Brand Blue
                </span>
              </div>

              <div className="py-4 text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-[#3B2418] leading-none flex items-center justify-center flex-wrap gap-2">
                  <span>THE</span>
                  <span className="inline-flex items-center justify-center bg-[#8EC5FF] text-[#3B2418] px-2.5 py-1 rounded-lg shadow-sm border border-[#3B2418]/10 transform rotate-1">
                    G
                  </span>
                  <span>COLLECTION</span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-[#3B2418]/8 flex items-center justify-between text-xs text-[#3B2418]/60">
                <span>Vibrant contrast using the signature #8EC5FF blue accent</span>
                <button
                  onClick={() => copyCode('<h1 className="text-xl sm:text-3xl md:text-4xl font-black uppercase text-[#3B2418]">THE <span className="bg-[#8EC5FF] text-[#3B2418] px-2 py-0.5 rounded-md">G</span> COLLECTION</h1>', 2)}
                  className="inline-flex items-center gap-1 text-[10px] font-mono hover:text-[#3B2418] font-bold"
                >
                  {copiedIndex === 2 ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedIndex === 2 ? "Copied!" : "Copy JSX"}</span>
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
                  className="inline-flex items-center gap-1 text-[10px] font-mono hover:text-[#3B2418] font-bold"
                >
                  {copiedIndex === 3 ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedIndex === 3 ? "Copied!" : "Copy JSX"}</span>
                </button>
              </div>
            </div>

            {/* VARIANT 4: Druk Wide (Ultra-Wide Bold Brutalist) */}
            <div className="p-6 rounded-2xl bg-white border border-[#3B2418]/12 shadow-2xs hover:border-[#3B2418] transition-all relative">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-[#3B2418]/60">
                  VARIANT D &bull; DRUK WIDE SUPER
                </span>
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
                <span>Extreme horizontal expansion, streetwear & high-end typography</span>
                <button
                  onClick={() => copyCode('<h1 className="font-druk-wide text-2xl md:text-3xl text-[#3B2418]">THE <span className="bg-[#3B2418] text-[#8EC5FF] px-2 py-0.5">G</span> COLLECTION</h1>', 4)}
                  className="inline-flex items-center gap-1 text-[10px] font-mono hover:text-[#3B2418] font-bold"
                >
                  {copiedIndex === 4 ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedIndex === 4 ? "Copied!" : "Copy JSX"}</span>
                </button>
              </div>
            </div>

            {/* VARIANT 5: Fine Double Border Stamp Badge */}
            <div className="p-6 rounded-2xl bg-white border border-[#3B2418]/12 shadow-2xs hover:border-[#3B2418] transition-all relative">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-[#3B2418]/60">
                  VARIANT E &bull; DOUBLE-LINE ATELIER STAMP
                </span>
                <span className="text-[10px] font-mono text-[#3B2418]/50 uppercase">
                  Framed Stamp Motif
                </span>
              </div>

              <div className="py-4 text-center">
                <div className="inline-flex items-center justify-center border-2 border-[#3B2418] px-6 py-2.5 rounded-2xl shadow-sm bg-[#FAF5EE]">
                  <span className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-wider text-[#3B2418]">
                    THE <span className="bg-[#3B2418] text-[#FAF5EE] px-2 py-0.5 rounded-md">G</span> COLLECTION
                  </span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-[#3B2418]/8 flex items-center justify-between text-xs text-[#3B2418]/60">
                <span>Contained architectural pill reminiscent of artisan seal badges</span>
                <button
                  onClick={() => copyCode('<div className="inline-flex border-2 border-[#3B2418] px-6 py-2.5 rounded-2xl bg-[#FAF5EE]"><span className="text-2xl font-black uppercase tracking-wider text-[#3B2418]">THE <span className="bg-[#3B2418] text-[#FAF5EE] px-2 py-0.5 rounded-md">G</span> COLLECTION</span></div>', 5)}
                  className="inline-flex items-center gap-1 text-[10px] font-mono hover:text-[#3B2418] font-bold"
                >
                  {copiedIndex === 5 ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedIndex === 5 ? "Copied!" : "Copy JSX"}</span>
                </button>
              </div>
            </div>

          </div>
        </section>

        {/* =========================================================================
            SECTION 2: BRAND COLOR SWATCH LABORATORY
        ========================================================================= */}
        <section className="bg-white/75 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/80 shadow-[0_12px_40px_rgba(59,36,24,0.06)] mb-10">
          <div className="flex items-center gap-2.5 pb-6 border-b border-[#3B2418]/10 mb-6">
            <div className="w-9 h-9 rounded-xl bg-[#3B2418] text-[#FAF5EE] flex items-center justify-center font-bold text-sm">
              02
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
                className="group p-3 rounded-2xl bg-white border border-[#3B2418]/10 hover:border-[#3B2418]/30 transition-all text-left shadow-2xs hover:scale-102 active:scale-98"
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
    </div>
  );
}
