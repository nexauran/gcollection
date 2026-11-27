"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import { Sparkles, Heart, Compass, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F2E8DA] text-[#3B2418] flex flex-col selection:bg-[#8EC5FF] selection:text-[#3B2418]">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 md:px-8 pt-28 sm:pt-36 pb-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 border border-white/80 ring-1 ring-[#3B2418]/5 shadow-2xs mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8EC5FF]" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] font-extrabold text-[#3B2418]">
              OUR ATELIER &amp; ROOTS
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-[#3B2418]">
            Craft &bull; Create &bull; Gift
          </h1>

          <p className="mt-3 text-sm sm:text-base md:text-lg text-[#3B2418]/80 leading-relaxed font-medium">
            G Collection is an online destination rooted in mindful making. We bring together thoughtful art materials, fine stationery, DIY crafts, and everyday artisanal essentials for creators across India.
          </p>
        </div>

        {/* Brand Mission & Story Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 items-center">
          <div className="rounded-3xl overflow-hidden bg-white p-2 border border-[#3B2418]/10 shadow-sm aspect-[4/3]">
            <img
              src="/hero/hero-bg-1.jpg"
              alt="Artisan workspace"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#8EC5FF] bg-[#3B2418] px-3 py-1 rounded-full w-fit">
              The Philosophy
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#3B2418]">
              Deliberate tools for deliberate ideas.
            </h2>
            <p className="text-sm text-[#3B2418]/80 leading-relaxed">
              In a digital-first world, we believe in the physical satisfaction of ink touching cotton paper, bristles blending gouache on canvas, and hands tying intricate cords. Every material in our collection is vetted for tactile quality and enduring craftsmanship.
            </p>
            <p className="text-sm text-[#3B2418]/80 leading-relaxed">
              Whether you are an aspiring painter, a slow-journal enthusiast, or seeking a memorable keepsake gift, G Collection is curated to accompany your creative journey.
            </p>
          </div>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#3B2418]/15">
          <div className="bg-[#FAF5EE] rounded-3xl p-6 border border-[#3B2418]/10">
            <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-[#3B2418] shadow-2xs mb-3">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#3B2418] mb-1">Curated Sourcing</h3>
            <p className="text-xs text-[#3B2418]/70 leading-relaxed">
              We partner directly with heritage workshops and independent makers across India to ensure authentic quality.
            </p>
          </div>

          <div className="bg-[#FAF5EE] rounded-3xl p-6 border border-[#3B2418]/10">
            <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-[#3B2418] shadow-2xs mb-3">
              <Heart className="w-5 h-5 text-rose-600" />
            </div>
            <h3 className="text-base font-bold text-[#3B2418] mb-1">Artisan First</h3>
            <p className="text-xs text-[#3B2418]/70 leading-relaxed">
              From hand-deckled paper to natural dye pigments, our products champion slow, mindful craftsmanship.
            </p>
          </div>

          <div className="bg-[#FAF5EE] rounded-3xl p-6 border border-[#3B2418]/10">
            <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-[#3B2418] shadow-2xs mb-3">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
            </div>
            <h3 className="text-base font-bold text-[#3B2418] mb-1">Pan-India Express</h3>
            <p className="text-xs text-[#3B2418]/70 leading-relaxed">
              Safe, multi-layer protective packaging guaranteeing pristine delivery from our atelier straight to your doorstep.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
