"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Compass, ArrowRight, ShoppingBag, Home as HomeIcon } from "lucide-react";

export default function NotFound() {
  const suggestedCategories = [
    { name: "Art & Craft", href: "/shop" },
    { name: "Stationery", href: "/shop" },
    { name: "DIY Kits", href: "/shop" },
    { name: "Gift Boxes", href: "/shop" },
  ];

  return (
    <div className="relative min-h-[100svh] w-full bg-[#F2E8DA] text-[#3B2418] flex flex-col justify-between selection:bg-[#8EC5FF] selection:text-[#3B2418] overflow-hidden">
      {/* Floating Capsule Navbar */}
      <Navbar />

      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
        {/* Soft Warm Center Spotlight */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] rounded-full blur-[100px] opacity-40 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, rgba(235, 175, 110, 0.45) 0%, rgba(245, 215, 160, 0.2) 50%, transparent 75%)"
          }}
        />

        {/* Tactile Dot Grid */}
        <div 
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(#3B2418 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Architectural Atelier Guidelines */}
        <div className="hidden xl:flex absolute top-6 left-8 items-center gap-2 text-[9px] tracking-[0.25em] text-[#3B2418]/35 font-mono">
          <span>+</span>
          <span>404 NOT FOUND &bull; ARCHIVE EXPLORER</span>
        </div>
        <div className="hidden xl:flex absolute top-6 right-8 items-center gap-2 text-[9px] tracking-[0.25em] text-[#3B2418]/35 font-mono">
          <span>EST. 2024 &bull; PAN-INDIA</span>
          <span>+</span>
        </div>
      </div>

      {/* Main 404 Stage */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-28 sm:pt-36 pb-12 max-w-2xl mx-auto w-full my-auto">
        
        {/* Compass Badge Icon */}
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-3xl bg-white/80 backdrop-blur-md border border-[#3B2418]/10 shadow-[0_8px_24px_rgba(59,36,24,0.08)] flex items-center justify-center mb-5 animate-hero-float">
          <Compass className="w-7 h-7 sm:w-8 sm:h-8 text-[#3B2418]/70" />
        </div>

        {/* Oversized Bespoke 404 Heading */}
        <div className="relative inline-block select-none">
          <span className="font-luxury-brand text-7xl sm:text-8xl md:text-9xl font-black tracking-tight text-[#3B2418] drop-shadow-sm leading-none">
            4<span className="text-[#8EC5FF]">0</span>4
          </span>
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-[#8EC5FF]/80 rounded-full" />
        </div>

        {/* Editorial Subheading */}
        <h1 className="mt-6 text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight text-[#3B2418]">
          Lost in the Atelier Archive
        </h1>

        {/* Warm Copy */}
        <p className="mt-2.5 text-xs sm:text-sm text-[#3B2418]/75 max-w-md mx-auto leading-relaxed font-medium">
          The craft piece, limited edition, or studio page you are looking for has wandered off our workbench or no longer exists.
        </p>

        {/* Primary & Secondary Action CTAs */}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto px-4">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#3B2418] text-[#F2E8DA] hover:bg-[#8EC5FF] hover:text-[#3B2418] font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-sm active:scale-95 group"
          >
            <HomeIcon className="w-4 h-4" />
            <span>Return to Atelier</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/shop"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/80 hover:bg-white text-[#3B2418] font-bold text-xs uppercase tracking-wider transition-all duration-200 border border-[#3B2418]/15 shadow-2xs active:scale-95"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Browse Shop</span>
          </Link>
        </div>

        {/* Quick Discovery Chips */}
        <div className="mt-8 pt-6 border-t border-[#3B2418]/10 w-full max-w-md">
          <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#3B2418]/50 font-bold mb-3">
            POPULAR DESTINATIONS
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {suggestedCategories.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="px-3.5 py-1.5 rounded-full bg-white/60 hover:bg-white border border-[#3B2418]/10 text-xs font-bold text-[#3B2418] hover:text-[#8EC5FF] transition-all shadow-2xs hover:scale-105 active:scale-95"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>

      </main>

      {/* Footer Hallmark */}
      <footer className="relative z-10 shrink-0 py-4 text-center select-none text-[10px] tracking-[0.2em] font-mono text-[#3B2418]/40">
        G COLLECTION &bull; JAIPUR &bull; PAN-INDIA
      </footer>
    </div>
  );
}
