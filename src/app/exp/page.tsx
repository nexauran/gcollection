"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Bell, CheckCircle2 } from "lucide-react";

export default function ExpComingSoonPage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNotify = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <div className="relative min-h-[100svh] w-full bg-[#FBF8F4] text-[#3B2418] flex flex-col justify-between py-8 sm:py-10 overflow-hidden selection:bg-[#8EC5FF] selection:text-[#3B2418]">

      {/* =====================================================================
          WARM CREAM STUDIO BACKGROUND & SUBTLE SWOOSHES
      ===================================================================== */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 50% 44%, #FFFFFF 0%, #FBF8F4 45%, #F2E8DA 100%)",
          }}
        />

        {/* Masked Dot-Matrix Craft Grid */}
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage: "radial-gradient(#3B2418 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse 68% 60% at 50% 46%, transparent 22%, black 85%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 68% 60% at 50% 46%, transparent 22%, black 85%)",
          }}
        />

        {/* Crisp Baby Blue Corner Swooshes */}
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <path
            d="M -20 180 C 140 145, 250 75, 310 -20 L 270 -20 C 215 60, 115 120, -20 150 Z"
            fill="#8EC5FF"
          />
          <path
            d="M 1030 920 C 1125 770, 1275 685, 1470 645 L 1470 685 C 1295 720, 1165 795, 1080 920 Z"
            fill="#8EC5FF"
          />
        </svg>
      </div>

      {/* Subtle Corner Fabric Accents */}
      <div
        className="hidden sm:block absolute -top-8 -right-14 md:-top-10 md:-right-20 z-[5] pointer-events-none select-none w-[220px] md:w-[300px] animate-fabric-float opacity-90"
        style={{ animationDelay: "1.2s" }}
        aria-hidden="true"
      >
        <Image
          src="/exp-assets/cream_fabric_m.png"
          alt="Warm cream fabric texture with M patch"
          width={1024}
          height={768}
          className="w-full h-auto object-contain -rotate-[38deg]"
        />
      </div>

      <div
        className="hidden sm:block absolute -bottom-10 -left-12 md:-bottom-12 md:-left-10 z-[5] pointer-events-none select-none w-[220px] md:w-[300px] animate-fabric-float opacity-90"
        aria-hidden="true"
      >
        <Image
          src="/exp-assets/brown_fabric_m.png"
          alt="Brown fabric texture with M patch"
          width={1024}
          height={768}
          className="w-full h-auto object-contain"
        />
      </div>

      {/* =====================================================================
          MAIN COMING SOON CONTENT
      ===================================================================== */}
      <main className="relative z-20 flex-1 flex flex-col items-center justify-center text-center max-w-2xl mx-auto w-full px-4 sm:px-6 py-4">
        {/* Status Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F2E8DA]/95 border border-[#3B2418]/12 shadow-2xs mb-4 sm:mb-5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8EC5FF] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8EC5FF]" />
          </span>
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.24em] uppercase text-[#3B2418]">
            Coming Soon &bull; Building The Ecosystem
          </span>
        </div>

        {/* Centerpiece MAKERS ARK Logo + Animated Orbital Curve & Sparkles */}
        <div className="relative flex items-center justify-center w-full max-w-[260px] sm:max-w-[360px] md:max-w-[420px] my-1 sm:my-2 animate-hero-fade-up">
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

          <svg
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute -left-4 sm:-left-8 bottom-4 sm:bottom-6 w-6 h-6 sm:w-7 sm:h-7 pointer-events-none select-none z-0 animate-sparkle-twinkle"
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

          <svg
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute -right-3 sm:-right-7 top-2 sm:top-4 w-7 h-7 sm:w-8 sm:h-8 pointer-events-none select-none z-0 animate-sparkle-twinkle"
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

        {/* Heading & Copy */}
        <h1 className="mt-3 sm:mt-4 text-xs sm:text-sm font-extrabold tracking-[0.34em] uppercase text-[#3B2418]/75">
          THE CREATIVE ECOSYSTEM
        </h1>

        <h2 className="mt-2 font-druk-wide text-2xl sm:text-4xl md:text-[2.6rem] uppercase tracking-tight text-[#3B2418] leading-none">
          COMING SOON
        </h2>

        <p className="mt-3 text-xs sm:text-sm text-[#3B2418]/75 max-w-md mx-auto leading-relaxed font-medium">
          We&apos;re crafting our creative marketplace, digital products, DIY
          tutorials, creative services, and maker community. Join the early
          access list below.
        </p>

        {/* Interactive Notify Form */}
        <div className="mt-6 w-full max-w-sm">
          {subscribed ? (
            <div className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#F2E8DA] border border-[#8EC5FF] text-[#3B2418] shadow-2xs">
              <CheckCircle2 className="w-4 h-4 text-[#8EC5FF]" />
              <span className="text-xs font-bold uppercase tracking-wider">
                You&apos;re on the launch list!
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleNotify}
              className="flex items-center gap-1.5 p-1.5 rounded-full bg-[#FFFFFF] border border-[#3B2418]/15 shadow-sm focus-within:border-[#3B2418] transition-colors"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email for early access..."
                required
                className="flex-1 bg-transparent px-4 py-2 text-xs font-medium text-[#3B2418] placeholder-[#3B2418]/45 focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-[#3B2418] hover:bg-[#8EC5FF] text-[#FFFFFF] hover:text-[#3B2418] text-xs font-bold uppercase tracking-wider transition-colors duration-200 flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Bell className="w-3.5 h-3.5" />
                <span>Notify Me</span>
              </button>
            </form>
          )}
        </div>
      </main>

      {/* Bottom Hallmark */}
      <footer className="relative z-20 text-center text-[10px] font-bold tracking-[0.2em] uppercase text-[#3B2418]/50 select-none">
        MAKERS ARK &bull; CREATE &bull; LEARN &bull; CONNECT
      </footer>
    </div>
  );
}
