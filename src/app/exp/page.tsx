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
  ExternalLink,
  Home,
  Package,
  Bookmark,
  Plus,
  MessageCircle,
  Smartphone,
  Maximize2,
  Minimize2,
  Filter,
  CheckCircle2,
  Gift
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

  // Mobile Bottom Nav Experiment States
  const [pinnedNav, setPinnedNav] = useState<number | null>(null);
  const [activeNavTabs, setActiveNavTabs] = useState<Record<number, string>>({
    1: "home",
    2: "home",
    3: "home",
    4: "home",
    5: "home",
    6: "home",
    7: "home",
    8: "home",
    9: "home",
    10: "home",
  });

  const [nav10Expanded, setNav10Expanded] = useState(false);

  const nav1Tabs = [
    { id: "home", label: "Home", icon: Home },
    { id: "shop", label: "Shop", icon: ShoppingBag },
    { id: "orders", label: "Orders", icon: Package },
    { id: "wishlist", label: "Saved", icon: Heart },
    { id: "account", label: "Account", icon: User },
  ];

  const nav1ActiveIndex = Math.max(0, nav1Tabs.findIndex(t => t.id === (activeNavTabs[1] || "home")));

  const handleTabClick = (navId: number, tabKey: string) => {
    setActiveNavTabs(prev => ({ ...prev, [navId]: tabKey }));
  };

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
      <main className="relative z-10 flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 pt-28 sm:pt-36 pb-32">
        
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
            Test and preview typography, 10 mobile bottom navigation bars, hamburger menus, and color palettes live.
          </p>
        </div>

        {/* =========================================================================
            SECTION 1: 10 MOBILE BOTTOM NAVIGATION BARS (NEW)
        ========================================================================= */}
        <section className="bg-white/75 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/80 shadow-[0_12px_40px_rgba(59,36,24,0.06)] mb-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#3B2418]/10 mb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#3B2418] text-[#FAF5EE] flex items-center justify-center font-bold text-sm">
                01
              </div>
              <div>
                <h2 className="font-black text-lg sm:text-xl uppercase tracking-tight text-[#3B2418]">
                  10 Mobile Bottom Navigation Bars
                </h2>
                <p className="text-xs text-[#3B2418]/60">
                  Interactive mobile-first navigation docks. Click tabs to test active states, or click &ldquo;Pin to Screen&rdquo; to test at the actual bottom of your viewport!
                </p>
              </div>
            </div>

            {pinnedNav !== null && (
              <button
                onClick={() => setPinnedNav(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#3B2418] text-[#FAF5EE] text-xs font-mono font-bold uppercase tracking-wider shadow-sm hover:bg-rose-700 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Unpin Bar #{pinnedNav}</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* -------------------------------------------------------------
                NAV 01: Floating Glassmorphism Island Pill
            ------------------------------------------------------------- */}
            <div className="p-5 rounded-2xl bg-[#FAF5EE] border border-[#3B2418]/12 flex flex-col justify-between lg:col-span-2">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#3B2418] text-[#FAF5EE] uppercase">
                      NAV 01 &bull; FEATURED
                    </span>
                    <h3 className="font-bold text-sm uppercase text-[#3B2418]">
                      Floating Glass Island & Interactive Mobile Phone Simulator
                    </h3>
                  </div>
                  <p className="text-xs text-[#3B2418]/65">
                    Click tabs on the dock below to watch the tab screen switch live in the iPhone simulator!
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPinnedNav(pinnedNav === 1 ? null : 1)}
                    className="px-3 py-1.5 rounded-full bg-white border border-[#3B2418]/15 text-[10px] font-mono font-bold uppercase text-[#3B2418] hover:border-[#3B2418] flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-[#8EC5FF]" />
                    <span>{pinnedNav === 1 ? "Unpin from Screen" : "Pin to Screen Bottom"}</span>
                  </button>
                </div>
              </div>

              {/* Live Interactive Phone Simulator Canvas */}
              <div className="py-2 flex flex-col items-center justify-center">
                
                {/* Simulated iPhone Device Frame */}
                <div className="w-full max-w-[340px] sm:max-w-[370px] h-[580px] rounded-[40px] border-[8px] border-[#2A160C] shadow-[0_25px_60px_rgba(59,36,24,0.22)] bg-[#F2E8DA] flex flex-col justify-between overflow-hidden relative">
                  
                  {/* Phone Top Notch / Dynamic Island */}
                  <div className="pt-2 px-6 flex items-center justify-between text-[11px] font-bold text-[#3B2418]/80 select-none z-30">
                    <span>9:41</span>
                    <div className="w-20 h-4 bg-[#2A160C] rounded-full mx-auto" />
                    <div className="flex items-center gap-1 text-[10px]">
                      <span>5G</span>
                      <div className="w-4 h-2 rounded-xs border border-[#3B2418] p-0.5 flex items-center">
                        <div className="w-full h-full bg-[#3B2418] rounded-2xs" />
                      </div>
                    </div>
                  </div>

                  {/* Phone Top Capsule Header */}
                  <div className="px-4 py-2 flex items-center justify-between border-b border-[#3B2418]/8 bg-white/40 backdrop-blur-md z-20">
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 rounded-md bg-[#3B2418] text-[#FAF5EE] font-black text-xs flex items-center justify-center">
                        G
                      </div>
                      <span className="font-druk-wide text-[10px] text-[#3B2418] tracking-wider">G COLLECTION</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-[#3B2418]/60">JAIPUR</span>
                      <div className="w-6 h-6 rounded-full bg-white border border-[#3B2418]/10 flex items-center justify-center">
                        <ShoppingBag className="w-3 h-3 text-[#3B2418]" />
                      </div>
                    </div>
                  </div>

                  {/* Dynamic Tab Viewport (Changes based on selected tab!) */}
                  <div className="flex-1 overflow-y-auto px-4 py-3 select-none">
                    
                    {/* TAB VIEW 1: HOME */}
                    {activeNavTabs[1] === "home" && (
                      <div className="space-y-3 animate-in fade-in zoom-in-95 duration-200">
                        <div className="p-4 rounded-2xl bg-white/80 border border-[#3B2418]/10 shadow-2xs text-center">
                          <span className="text-[8px] font-mono uppercase tracking-[0.25em] text-[#C88A4B] font-bold">
                            ATELIER FRONTPAGE
                          </span>
                          <h4 className="font-druk-wide text-base text-[#3B2418] mt-1 leading-tight">
                            THE <span className="bg-[#3B2418] text-[#8EC5FF] px-1.5 py-0.5 rounded-xs">G</span> COLLECTION
                          </h4>
                          <p className="text-[10px] text-[#3B2418]/70 mt-1 font-medium">
                            CRAFT &bull; CREATE &bull; GIFT
                          </p>
                          <div className="mt-2.5 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#3B2418] text-[#FAF5EE] text-[9px] font-bold uppercase tracking-wider">
                            <span>Browse New Drops</span>
                            <ArrowRight className="w-2.5 h-2.5" />
                          </div>
                        </div>

                        {/* Quick Category Chips */}
                        <div>
                          <span className="block text-[9px] font-mono text-[#3B2418]/50 uppercase tracking-wider mb-1.5 font-bold">
                            Explore Craft Sectors
                          </span>
                          <div className="grid grid-cols-2 gap-1.5">
                            {["Art & Craft", "Fine Stationery", "DIY Studio Kits", "Gift Boxes"].map(c => (
                              <div key={c} className="p-2 rounded-xl bg-white/60 border border-[#3B2418]/8 text-[10px] font-bold text-[#3B2418] flex items-center justify-between">
                                <span>{c}</span>
                                <ChevronRight className="w-3 h-3 text-[#3B2418]/30" />
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Highlight Card */}
                        <div className="p-3 rounded-2xl bg-[#FAF5EE] border border-[#3B2418]/10 flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#8EC5FF]/30 border border-[#8EC5FF]/50 flex items-center justify-center text-xs">
                            🎨
                          </div>
                          <div>
                            <span className="text-[10px] font-bold text-[#3B2418] block">Atelier Acrylic Pigment Kit</span>
                            <span className="text-[9px] font-mono text-[#3B2418]/60">₹1,299 &bull; Hand-ground pigment</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* TAB VIEW 2: SHOP / CATALOG */}
                    {activeNavTabs[1] === "shop" && (
                      <div className="space-y-3 animate-in fade-in zoom-in-95 duration-200">
                        {/* Mini Search */}
                        <div className="p-2 rounded-xl bg-white border border-[#3B2418]/12 flex items-center gap-2 shadow-2xs">
                          <Search className="w-3.5 h-3.5 text-[#3B2418]/40 ml-1" />
                          <span className="text-[10px] text-[#3B2418]/40">Search 60+ artisan products...</span>
                        </div>

                        {/* Product Grid */}
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { name: "Handmade Journal", price: "₹499", tag: "STATIONERY" },
                            { name: "Resin Art Starter", price: "₹899", tag: "DIY KIT" },
                            { name: "Bronze Compass", price: "₹1,450", tag: "KEEPSAKE" },
                            { name: "Craft Gift Hamper", price: "₹2,199", tag: "GIFT BOX" },
                          ].map(item => (
                            <div key={item.name} className="p-2.5 rounded-xl bg-white/90 border border-[#3B2418]/10 flex flex-col justify-between shadow-2xs">
                              <div>
                                <span className="text-[7.5px] font-mono text-[#C88A4B] font-bold">{item.tag}</span>
                                <h5 className="font-bold text-[10px] text-[#3B2418] leading-tight mt-0.5">{item.name}</h5>
                              </div>
                              <div className="mt-2 flex items-center justify-between pt-1.5 border-t border-[#3B2418]/8">
                                <span className="font-mono text-[9px] font-bold text-[#3B2418]">{item.price}</span>
                                <span className="text-[8px] font-bold px-1.5 py-0.5 rounded-md bg-[#3B2418] text-white">+ Bag</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* TAB VIEW 3: ORDERS */}
                    {activeNavTabs[1] === "orders" && (
                      <div className="space-y-3 animate-in fade-in zoom-in-95 duration-200">
                        <div className="p-3.5 rounded-2xl bg-white border border-[#3B2418]/12 shadow-2xs">
                          <div className="flex items-center justify-between pb-2 border-b border-[#3B2418]/8">
                            <span className="text-[9px] font-mono font-bold text-[#3B2418]">ORDER #GC-9042</span>
                            <span className="text-[8px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                              IN TRANSIT
                            </span>
                          </div>
                          
                          <div className="py-2.5 space-y-2">
                            <div className="flex items-center gap-2 text-[9px] text-[#3B2418]">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Dispatched from Jaipur Atelier</span>
                            </div>
                            <div className="flex items-center gap-2 text-[9px] text-[#3B2418] font-bold">
                              <Package className="w-3.5 h-3.5 text-[#8EC5FF]" />
                              <span>Expected Delivery: Tomorrow, 2:00 PM</span>
                            </div>
                          </div>

                          <div className="pt-2 border-t border-[#3B2418]/8 flex items-center justify-between text-[9px]">
                            <span className="text-[#3B2418]/60">2 items &bull; ₹1,798</span>
                            <span className="font-bold text-[#3B2418] underline">View Details</span>
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-white/60 border border-[#3B2418]/10 text-center">
                          <span className="text-[10px] text-[#3B2418]/70 block font-medium">Looking for another order?</span>
                          <span className="text-[9px] font-mono text-[#8EC5FF] font-bold mt-0.5 block">Enter Order ID & Tracking &rarr;</span>
                        </div>
                      </div>
                    )}

                    {/* TAB VIEW 4: SAVED / WISHLIST */}
                    {activeNavTabs[1] === "wishlist" && (
                      <div className="space-y-2.5 animate-in fade-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between px-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#3B2418]">
                            Saved Atelier Pieces (2)
                          </span>
                          <span className="text-[9px] font-mono text-[#3B2418]/50">WISHLIST</span>
                        </div>

                        {[
                          { title: "Ceramic Palette & Knife", price: "₹650", inStock: true },
                          { title: "Limited Wax Seal Stamp Set", price: "₹1,150", inStock: true },
                        ].map(w => (
                          <div key={w.title} className="p-2.5 rounded-xl bg-white border border-[#3B2418]/10 flex items-center justify-between shadow-2xs">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-lg bg-[#FAF5EE] border border-[#3B2418]/10 flex items-center justify-center">
                                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                              </div>
                              <div>
                                <h6 className="font-bold text-[10px] text-[#3B2418]">{w.title}</h6>
                                <span className="font-mono text-[9px] text-[#3B2418]/60">{w.price}</span>
                              </div>
                            </div>
                            <button className="px-2 py-1 rounded-md bg-[#3B2418] text-[#FAF5EE] text-[8px] font-bold uppercase">
                              Move to Bag
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* TAB VIEW 5: ACCOUNT */}
                    {activeNavTabs[1] === "account" && (
                      <div className="space-y-2.5 animate-in fade-in zoom-in-95 duration-200">
                        <div className="p-3.5 rounded-2xl bg-white border border-[#3B2418]/12 text-center shadow-2xs">
                          <div className="w-10 h-10 rounded-full bg-[#3B2418] text-[#FAF5EE] font-bold text-sm flex items-center justify-center mx-auto mb-1.5">
                            G
                          </div>
                          <h5 className="font-bold text-xs text-[#3B2418]">Atelier Collector</h5>
                          <span className="text-[9px] font-mono text-[#3B2418]/60">collector@gcollection.in</span>
                        </div>

                        <div className="bg-white/80 rounded-xl border border-[#3B2418]/10 overflow-hidden divide-y divide-[#3B2418]/8 text-[10px] font-bold text-[#3B2418]">
                          {["Shipping Addresses (1)", "Saved Payment Methods", "Atelier Care & WhatsApp Support", "Sign Out"].map(opt => (
                            <div key={opt} className="p-2.5 flex items-center justify-between hover:bg-[#FAF5EE] cursor-pointer">
                              <span>{opt}</span>
                              <ChevronRight className="w-3 h-3 text-[#3B2418]/30" />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>

                  {/* Phone Bottom Dock Area: Docked Glassmorphism Island */}
                  <div className="p-2.5 pb-4 bg-gradient-to-t from-[#F2E8DA] via-[#F2E8DA]/95 to-transparent z-20">
                    <div className="relative group">
                      {/* Ambient Luminous Glass Halo */}
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#8EC5FF]/30 via-white/40 to-[#C88A4B]/25 blur-md -z-10" />

                      <nav className="relative w-full rounded-full bg-white/60 backdrop-blur-3xl border border-white/80 shadow-[0_12px_30px_rgba(59,36,24,0.15),inset_0_1px_2px_rgba(255,255,255,0.95)] ring-1 ring-[#3B2418]/8 p-1 flex items-center justify-between overflow-hidden">
                        {/* Liquid Sliding Active Capsule Pill */}
                        <div 
                          className="absolute top-1 bottom-1 rounded-full bg-[#3B2418] shadow-[0_4px_12px_rgba(59,36,24,0.22)] transition-all duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] z-0"
                          style={{
                            width: `calc((100% - 8px) / ${nav1Tabs.length})`,
                            left: `calc(4px + ${nav1ActiveIndex} * ((100% - 8px) / ${nav1Tabs.length}))`
                          }}
                        />

                        {nav1Tabs.map((tab, idx) => {
                          const Icon = tab.icon;
                          const isActive = nav1ActiveIndex === idx;
                          return (
                            <button
                              key={tab.id}
                              onClick={() => handleTabClick(1, tab.id)}
                              className="relative z-10 flex-1 flex flex-col items-center justify-center py-1.5 rounded-full transition-all duration-300 cursor-pointer select-none"
                            >
                              <Icon className={`w-3.5 h-3.5 transition-all duration-300 ${
                                isActive 
                                  ? "text-[#FAF5EE] scale-110" 
                                  : "text-[#3B2418]/65 hover:text-[#3B2418]"
                              }`} />
                              <span className={`text-[8px] font-bold mt-0.5 tracking-tight transition-colors duration-300 ${
                                isActive ? "text-[#FAF5EE]" : "text-[#3B2418]/65"
                              }`}>
                                {tab.label}
                              </span>
                            </button>
                          );
                        })}
                      </nav>
                    </div>

                    {/* iPhone Home Bar Indicator */}
                    <div className="w-28 h-1 rounded-full bg-[#3B2418]/25 mx-auto mt-2" />
                  </div>

                </div>
              </div>
            </div>

            {/* -------------------------------------------------------------
                NAV 02: Center Raised Action "Craft" Dock
            ------------------------------------------------------------- */}
            <div className="p-5 rounded-2xl bg-[#FAF5EE] border border-[#3B2418]/12 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#8EC5FF] text-[#3B2418] uppercase">
                      NAV 02
                    </span>
                    <h3 className="font-bold text-xs uppercase text-[#3B2418]">Center Raised Action Dock</h3>
                  </div>
                  <button
                    onClick={() => setPinnedNav(pinnedNav === 2 ? null : 2)}
                    className="text-[10px] font-mono font-bold uppercase text-[#3B2418]/70 hover:text-[#3B2418] flex items-center gap-1"
                  >
                    <Smartphone className="w-3 h-3 text-[#8EC5FF]" />
                    <span>{pinnedNav === 2 ? "Unpin" : "Pin to Screen"}</span>
                  </button>
                </div>
                <p className="text-[11px] text-[#3B2418]/65 mb-4">
                  Elevated center brand badge with golden/blue ring halo, flanked by 4 standard navigation tabs.
                </p>
              </div>

              {/* Live Interactive Dock */}
              <div className="py-3 px-2 flex justify-center">
                <nav className="w-full max-w-sm rounded-2xl bg-white border border-[#3B2418]/12 shadow-md px-3 py-2 flex items-center justify-between relative">
                  <button
                    onClick={() => handleTabClick(2, "home")}
                    className={`flex flex-col items-center justify-center py-1 px-2.5 transition-colors ${activeNavTabs[2] === "home" ? "text-[#3B2418] font-black" : "text-[#3B2418]/50"}`}
                  >
                    <Home className="w-4 h-4" />
                    <span className="text-[9px] mt-0.5">Home</span>
                  </button>

                  <button
                    onClick={() => handleTabClick(2, "explore")}
                    className={`flex flex-col items-center justify-center py-1 px-2.5 transition-colors ${activeNavTabs[2] === "explore" ? "text-[#3B2418] font-black" : "text-[#3B2418]/50"}`}
                  >
                    <Compass className="w-4 h-4" />
                    <span className="text-[9px] mt-0.5">Explore</span>
                  </button>

                  {/* Elevated Center Button */}
                  <div className="relative -top-5 flex flex-col items-center">
                    <button
                      onClick={() => handleTabClick(2, "center")}
                      className={`w-12 h-12 rounded-full bg-[#3B2418] text-[#8EC5FF] flex items-center justify-center shadow-lg ring-4 ring-[#FAF5EE] hover:scale-110 active:scale-95 transition-transform cursor-pointer ${
                        activeNavTabs[2] === "center" ? "ring-[#8EC5FF]" : ""
                      }`}
                    >
                      <ShoppingBag className="w-5 h-5 text-[#8EC5FF]" />
                    </button>
                    <span className="text-[9px] font-black uppercase text-[#3B2418] mt-1">Cart</span>
                  </div>

                  <button
                    onClick={() => handleTabClick(2, "saved")}
                    className={`flex flex-col items-center justify-center py-1 px-2.5 transition-colors ${activeNavTabs[2] === "saved" ? "text-[#3B2418] font-black" : "text-[#3B2418]/50"}`}
                  >
                    <Heart className="w-4 h-4" />
                    <span className="text-[9px] mt-0.5">Saved</span>
                  </button>

                  <button
                    onClick={() => handleTabClick(2, "user")}
                    className={`flex flex-col items-center justify-center py-1 px-2.5 transition-colors ${activeNavTabs[2] === "user" ? "text-[#3B2418] font-black" : "text-[#3B2418]/50"}`}
                  >
                    <User className="w-4 h-4" />
                    <span className="text-[9px] mt-0.5">Profile</span>
                  </button>
                </nav>
              </div>
            </div>

            {/* -------------------------------------------------------------
                NAV 03: Editorial Minimalist Dot & Line Indicator
            ------------------------------------------------------------- */}
            <div className="p-5 rounded-2xl bg-[#FAF5EE] border border-[#3B2418]/12 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#C88A4B] text-white uppercase">
                      NAV 03
                    </span>
                    <h3 className="font-bold text-xs uppercase text-[#3B2418]">Editorial Minimal Dot & Line</h3>
                  </div>
                  <button
                    onClick={() => setPinnedNav(pinnedNav === 3 ? null : 3)}
                    className="text-[10px] font-mono font-bold uppercase text-[#3B2418]/70 hover:text-[#3B2418] flex items-center gap-1"
                  >
                    <Smartphone className="w-3 h-3 text-[#8EC5FF]" />
                    <span>{pinnedNav === 3 ? "Unpin" : "Pin to Screen"}</span>
                  </button>
                </div>
                <p className="text-[11px] text-[#3B2418]/65 mb-4">
                  High-fashion editorial layout (Celine / Aesop style) with delicate dot and baseline highlights.
                </p>
              </div>

              {/* Live Interactive Dock */}
              <div className="py-3 px-2 flex justify-center">
                <nav className="w-full max-w-sm bg-white rounded-xl border border-[#3B2418]/15 shadow-xs py-2 px-3 flex items-center justify-around">
                  {[
                    { id: "home", label: "INDEX" },
                    { id: "shop", label: "CATALOG" },
                    { id: "bag", label: "BAG (2)" },
                    { id: "orders", label: "TRACK" },
                  ].map((tab) => {
                    const isActive = activeNavTabs[3] === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => handleTabClick(3, tab.id)}
                        className="flex flex-col items-center justify-center py-1.5 px-3 relative cursor-pointer"
                      >
                        <span className={`text-[10px] font-mono tracking-widest uppercase transition-colors ${
                          isActive ? "text-[#3B2418] font-black" : "text-[#3B2418]/45 hover:text-[#3B2418]"
                        }`}>
                          {tab.label}
                        </span>
                        <span className={`w-1.5 h-1.5 rounded-full mt-1 transition-all ${
                          isActive ? "bg-[#8EC5FF] scale-100" : "bg-transparent scale-0"
                        }`} />
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* -------------------------------------------------------------
                NAV 04: Dynamic Sliding Capsule (Text + Icon Expansion)
            ------------------------------------------------------------- */}
            <div className="p-5 rounded-2xl bg-[#FAF5EE] border border-[#3B2418]/12 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-800 text-white uppercase">
                      NAV 04
                    </span>
                    <h3 className="font-bold text-xs uppercase text-[#3B2418]">Dynamic Capsule Expansion</h3>
                  </div>
                  <button
                    onClick={() => setPinnedNav(pinnedNav === 4 ? null : 4)}
                    className="text-[10px] font-mono font-bold uppercase text-[#3B2418]/70 hover:text-[#3B2418] flex items-center gap-1"
                  >
                    <Smartphone className="w-3 h-3 text-[#8EC5FF]" />
                    <span>{pinnedNav === 4 ? "Unpin" : "Pin to Screen"}</span>
                  </button>
                </div>
                <p className="text-[11px] text-[#3B2418]/65 mb-4">
                  Active item expands to display icon + text label in an espresso pill, while inactives stay compact.
                </p>
              </div>

              {/* Live Interactive Dock */}
              <div className="py-3 px-2 flex justify-center">
                <nav className="w-full max-w-sm rounded-2xl bg-white border border-[#3B2418]/12 shadow-sm p-1.5 flex items-center justify-between">
                  {[
                    { id: "home", label: "Home", icon: Home },
                    { id: "shop", label: "Shop", icon: ShoppingBag },
                    { id: "saved", label: "Saved", icon: Heart },
                    { id: "user", label: "Account", icon: User },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeNavTabs[4] === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => handleTabClick(4, tab.id)}
                        className={`flex items-center gap-1.5 py-2 px-3 rounded-xl transition-all duration-300 cursor-pointer ${
                          isActive 
                            ? "bg-[#3B2418] text-[#FAF5EE] shadow-xs px-4" 
                            : "text-[#3B2418]/50 hover:text-[#3B2418]"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {isActive && (
                          <span className="text-[11px] font-bold whitespace-nowrap animate-in fade-in duration-200">
                            {tab.label}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* -------------------------------------------------------------
                NAV 05: Concierge Search & Quick Bag Dock
            ------------------------------------------------------------- */}
            <div className="p-5 rounded-2xl bg-[#FAF5EE] border border-[#3B2418]/12 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#3B2418] text-[#FAF5EE] uppercase">
                      NAV 05
                    </span>
                    <h3 className="font-bold text-xs uppercase text-[#3B2418]">Concierge Search Dock</h3>
                  </div>
                  <button
                    onClick={() => setPinnedNav(pinnedNav === 5 ? null : 5)}
                    className="text-[10px] font-mono font-bold uppercase text-[#3B2418]/70 hover:text-[#3B2418] flex items-center gap-1"
                  >
                    <Smartphone className="w-3 h-3 text-[#8EC5FF]" />
                    <span>{pinnedNav === 5 ? "Unpin" : "Pin to Screen"}</span>
                  </button>
                </div>
                <p className="text-[11px] text-[#3B2418]/65 mb-4">
                  Built-in micro search pill right inside the bottom bar with instant cart total.
                </p>
              </div>

              {/* Live Interactive Dock */}
              <div className="py-3 px-2 flex justify-center">
                <nav className="w-full max-w-sm rounded-full bg-white/95 backdrop-blur-xl border border-[#3B2418]/15 shadow-md p-1.5 flex items-center justify-between gap-1">
                  <button
                    onClick={() => handleTabClick(5, "home")}
                    className={`p-2.5 rounded-full transition-colors ${activeNavTabs[5] === "home" ? "bg-[#3B2418] text-white" : "text-[#3B2418]/60"}`}
                  >
                    <Home className="w-4 h-4" />
                  </button>

                  <div className="flex-1 px-3 py-1.5 rounded-full bg-[#FAF5EE] border border-[#3B2418]/10 flex items-center gap-2 text-xs text-[#3B2418]/50">
                    <Search className="w-3.5 h-3.5 text-[#3B2418]/40" />
                    <span className="text-[10px] truncate">Search crafts...</span>
                  </div>

                  <button
                    onClick={() => handleTabClick(5, "bag")}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full font-bold text-xs transition-colors ${
                      activeNavTabs[5] === "bag" ? "bg-[#3B2418] text-[#FAF5EE]" : "bg-[#8EC5FF] text-[#3B2418]"
                    }`}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-mono">₹1,299</span>
                  </button>
                </nav>
              </div>
            </div>

            {/* -------------------------------------------------------------
                NAV 06: Espresso Obsidian Night Dock
            ------------------------------------------------------------- */}
            <div className="p-5 rounded-2xl bg-[#FAF5EE] border border-[#3B2418]/12 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#3B2418] text-[#8EC5FF] uppercase">
                      NAV 06
                    </span>
                    <h3 className="font-bold text-xs uppercase text-[#3B2418]">Espresso Obsidian Night Dock</h3>
                  </div>
                  <button
                    onClick={() => setPinnedNav(pinnedNav === 6 ? null : 6)}
                    className="text-[10px] font-mono font-bold uppercase text-[#3B2418]/70 hover:text-[#3B2418] flex items-center gap-1"
                  >
                    <Smartphone className="w-3 h-3 text-[#8EC5FF]" />
                    <span>{pinnedNav === 6 ? "Unpin" : "Pin to Screen"}</span>
                  </button>
                </div>
                <p className="text-[11px] text-[#3B2418]/65 mb-4">
                  High-contrast deep brown dock with electric baby blue glow and celestial star indicators.
                </p>
              </div>

              {/* Live Interactive Dock */}
              <div className="py-3 px-2 flex justify-center">
                <nav className="w-full max-w-sm rounded-2xl bg-[#3B2418] text-[#FAF5EE] shadow-[0_12px_36px_rgba(59,36,24,0.3)] p-2 flex items-center justify-around border border-[#3B2418]">
                  {[
                    { id: "home", label: "Atelier", icon: Home },
                    { id: "shop", label: "Shop", icon: ShoppingBag },
                    { id: "orders", label: "Orders", icon: Package },
                    { id: "bag", label: "Bag", icon: Heart },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeNavTabs[6] === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => handleTabClick(6, tab.id)}
                        className={`flex flex-col items-center justify-center py-1.5 px-3 relative transition-all ${
                          isActive ? "text-[#8EC5FF] scale-105" : "text-[#FAF5EE]/50 hover:text-[#FAF5EE]"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="text-[9px] font-mono tracking-wider uppercase mt-1">{tab.label}</span>
                        {isActive && (
                          <span className="absolute -top-1 text-[8px] text-[#8EC5FF]">✦</span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* -------------------------------------------------------------
                NAV 07: Brutalist Druk Wide Typography Bar
            ------------------------------------------------------------- */}
            <div className="p-5 rounded-2xl bg-[#FAF5EE] border border-[#3B2418]/12 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-zinc-800 text-white uppercase">
                      NAV 07
                    </span>
                    <h3 className="font-bold text-xs uppercase text-[#3B2418]">Druk Wide Brutalist Bar</h3>
                  </div>
                  <button
                    onClick={() => setPinnedNav(pinnedNav === 7 ? null : 7)}
                    className="text-[10px] font-mono font-bold uppercase text-[#3B2418]/70 hover:text-[#3B2418] flex items-center gap-1"
                  >
                    <Smartphone className="w-3 h-3 text-[#8EC5FF]" />
                    <span>{pinnedNav === 7 ? "Unpin" : "Pin to Screen"}</span>
                  </button>
                </div>
                <p className="text-[11px] text-[#3B2418]/65 mb-4">
                  Text-dominant streetwear-luxury bar utilizing the official Druk Wide font family.
                </p>
              </div>

              {/* Live Interactive Dock */}
              <div className="py-3 px-2 flex justify-center">
                <nav className="w-full max-w-sm rounded-xl bg-white border-2 border-[#3B2418] p-1 grid grid-cols-4 gap-1 shadow-sm font-druk-wide">
                  {[
                    { id: "home", label: "HOME" },
                    { id: "shop", label: "SHOP" },
                    { id: "cart", label: "CART" },
                    { id: "menu", label: "MORE" },
                  ].map((tab) => {
                    const isActive = activeNavTabs[7] === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => handleTabClick(7, tab.id)}
                        className={`py-2 text-[10px] sm:text-[11px] transition-colors rounded-sm ${
                          isActive 
                            ? "bg-[#3B2418] text-[#8EC5FF]" 
                            : "text-[#3B2418] hover:bg-[#3B2418]/10"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* -------------------------------------------------------------
                NAV 08: Split Dual Capsule Pods
            ------------------------------------------------------------- */}
            <div className="p-5 rounded-2xl bg-[#FAF5EE] border border-[#3B2418]/12 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-700 text-white uppercase">
                      NAV 08
                    </span>
                    <h3 className="font-bold text-xs uppercase text-[#3B2418]">Split Dual Capsule Pods</h3>
                  </div>
                  <button
                    onClick={() => setPinnedNav(pinnedNav === 8 ? null : 8)}
                    className="text-[10px] font-mono font-bold uppercase text-[#3B2418]/70 hover:text-[#3B2418] flex items-center gap-1"
                  >
                    <Smartphone className="w-3 h-3 text-[#8EC5FF]" />
                    <span>{pinnedNav === 8 ? "Unpin" : "Pin to Screen"}</span>
                  </button>
                </div>
                <p className="text-[11px] text-[#3B2418]/65 mb-4">
                  Two disconnected floating islands: Left pod for navigation, right pod for quick cart access.
                </p>
              </div>

              {/* Live Interactive Dock */}
              <div className="py-3 px-2 flex justify-center">
                <div className="w-full max-w-sm flex items-center justify-between gap-3">
                  {/* Left Navigation Pod */}
                  <div className="flex-1 rounded-full bg-white/95 backdrop-blur-xl border border-[#3B2418]/15 shadow-sm p-1.5 flex items-center justify-around">
                    <button
                      onClick={() => handleTabClick(8, "home")}
                      className={`p-2 rounded-full ${activeNavTabs[8] === "home" ? "bg-[#3B2418] text-[#FAF5EE]" : "text-[#3B2418]/60"}`}
                    >
                      <Home className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleTabClick(8, "search")}
                      className={`p-2 rounded-full ${activeNavTabs[8] === "search" ? "bg-[#3B2418] text-[#FAF5EE]" : "text-[#3B2418]/60"}`}
                    >
                      <Search className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleTabClick(8, "heart")}
                      className={`p-2 rounded-full ${activeNavTabs[8] === "heart" ? "bg-[#3B2418] text-[#FAF5EE]" : "text-[#3B2418]/60"}`}
                    >
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Right Cart Pod */}
                  <button
                    onClick={() => handleTabClick(8, "cart")}
                    className={`px-4 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-sm transition-transform active:scale-95 ${
                      activeNavTabs[8] === "cart" ? "bg-[#8EC5FF] text-[#3B2418]" : "bg-[#3B2418] text-[#FAF5EE]"
                    }`}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-mono">BAG (2)</span>
                  </button>
                </div>
              </div>
            </div>

            {/* -------------------------------------------------------------
                NAV 09: Architectural Drafting & Astrolabe Bar
            ------------------------------------------------------------- */}
            <div className="p-5 rounded-2xl bg-[#FAF5EE] border border-[#3B2418]/12 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#C88A4B] text-white uppercase">
                      NAV 09
                    </span>
                    <h3 className="font-bold text-xs uppercase text-[#3B2418]">Architectural Astrolabe Bar</h3>
                  </div>
                  <button
                    onClick={() => setPinnedNav(pinnedNav === 9 ? null : 9)}
                    className="text-[10px] font-mono font-bold uppercase text-[#3B2418]/70 hover:text-[#3B2418] flex items-center gap-1"
                  >
                    <Smartphone className="w-3 h-3 text-[#8EC5FF]" />
                    <span>{pinnedNav === 9 ? "Unpin" : "Pin to Screen"}</span>
                  </button>
                </div>
                <p className="text-[11px] text-[#3B2418]/65 mb-4">
                  Dashed drafting guidelines, corner folio registration marks, and spinning Jaipur astrolabe.
                </p>
              </div>

              {/* Live Interactive Dock */}
              <div className="py-3 px-2 flex justify-center">
                <nav className="w-full max-w-sm bg-white rounded-xl border border-[#3B2418]/20 shadow-sm p-2 flex items-center justify-between relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-0.5 border-t border-dashed border-[#C88A4B]/40" />

                  <button
                    onClick={() => handleTabClick(9, "home")}
                    className={`flex flex-col items-center justify-center px-3 py-1 font-mono text-[9px] ${
                      activeNavTabs[9] === "home" ? "text-[#3B2418] font-bold" : "text-[#3B2418]/40"
                    }`}
                  >
                    <span>+ 01</span>
                    <span className="font-bold uppercase tracking-wider">HOME</span>
                  </button>

                  <button
                    onClick={() => handleTabClick(9, "shop")}
                    className={`flex flex-col items-center justify-center px-3 py-1 font-mono text-[9px] ${
                      activeNavTabs[9] === "shop" ? "text-[#3B2418] font-bold" : "text-[#3B2418]/40"
                    }`}
                  >
                    <span>+ 02</span>
                    <span className="font-bold uppercase tracking-wider">SHOP</span>
                  </button>

                  {/* Center Compass */}
                  <button
                    onClick={() => handleTabClick(9, "compass")}
                    className="w-9 h-9 rounded-full bg-[#FAF5EE] border border-[#C88A4B]/30 flex items-center justify-center text-[#3B2418] group"
                  >
                    <Compass className="w-4 h-4 text-[#C88A4B] group-hover:rotate-45 transition-transform" />
                  </button>

                  <button
                    onClick={() => handleTabClick(9, "archive")}
                    className={`flex flex-col items-center justify-center px-3 py-1 font-mono text-[9px] ${
                      activeNavTabs[9] === "archive" ? "text-[#3B2418] font-bold" : "text-[#3B2418]/40"
                    }`}
                  >
                    <span>+ 03</span>
                    <span className="font-bold uppercase tracking-wider">ORDER</span>
                  </button>

                  <button
                    onClick={() => handleTabClick(9, "bag")}
                    className={`flex flex-col items-center justify-center px-3 py-1 font-mono text-[9px] ${
                      activeNavTabs[9] === "bag" ? "text-[#3B2418] font-bold" : "text-[#3B2418]/40"
                    }`}
                  >
                    <span>+ 04</span>
                    <span className="font-bold uppercase tracking-wider">CART</span>
                  </button>
                </nav>
              </div>
            </div>

            {/* -------------------------------------------------------------
                NAV 10: Radial Expandable Quick-Fan Menu
            ------------------------------------------------------------- */}
            <div className="p-5 rounded-2xl bg-[#FAF5EE] border border-[#3B2418]/12 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-purple-700 text-white uppercase">
                      NAV 10
                    </span>
                    <h3 className="font-bold text-xs uppercase text-[#3B2418]">Radial Expandable Action Dock</h3>
                  </div>
                  <button
                    onClick={() => setPinnedNav(pinnedNav === 10 ? null : 10)}
                    className="text-[10px] font-mono font-bold uppercase text-[#3B2418]/70 hover:text-[#3B2418] flex items-center gap-1"
                  >
                    <Smartphone className="w-3 h-3 text-[#8EC5FF]" />
                    <span>{pinnedNav === 10 ? "Unpin" : "Pin to Screen"}</span>
                  </button>
                </div>
                <p className="text-[11px] text-[#3B2418]/65 mb-4">
                  Center &ldquo;+&rdquo; button triggers a floating radial popover with instant actions (WhatsApp, Gift box, Track, Search).
                </p>
              </div>

              {/* Live Interactive Dock */}
              <div className="py-3 px-2 flex justify-center relative">
                {nav10Expanded && (
                  <div className="absolute -top-16 inset-x-8 bg-white/95 backdrop-blur-xl border border-[#3B2418]/15 rounded-2xl p-2.5 shadow-xl flex items-center justify-around animate-in zoom-in-95 duration-200 z-20">
                    <button className="flex flex-col items-center p-1 hover:text-[#8EC5FF]">
                      <Gift className="w-4 h-4 text-[#C88A4B]" />
                      <span className="text-[8px] font-bold mt-1">Gift Box</span>
                    </button>
                    <button className="flex flex-col items-center p-1 hover:text-[#8EC5FF]">
                      <Package className="w-4 h-4 text-[#3B2418]" />
                      <span className="text-[8px] font-bold mt-1">Track</span>
                    </button>
                    <button className="flex flex-col items-center p-1 hover:text-[#8EC5FF]">
                      <MessageCircle className="w-4 h-4 text-emerald-600" />
                      <span className="text-[8px] font-bold mt-1">WhatsApp</span>
                    </button>
                    <button className="flex flex-col items-center p-1 hover:text-[#8EC5FF]">
                      <Search className="w-4 h-4 text-[#8EC5FF]" />
                      <span className="text-[8px] font-bold mt-1">Search</span>
                    </button>
                  </div>
                )}

                <nav className="w-full max-w-sm rounded-2xl bg-white border border-[#3B2418]/12 shadow-sm px-3 py-2 flex items-center justify-between relative">
                  <button
                    onClick={() => handleTabClick(10, "home")}
                    className={`flex flex-col items-center p-1 ${activeNavTabs[10] === "home" ? "text-[#3B2418] font-black" : "text-[#3B2418]/50"}`}
                  >
                    <Home className="w-4 h-4" />
                    <span className="text-[9px]">Home</span>
                  </button>

                  <button
                    onClick={() => handleTabClick(10, "shop")}
                    className={`flex flex-col items-center p-1 ${activeNavTabs[10] === "shop" ? "text-[#3B2418] font-black" : "text-[#3B2418]/50"}`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span className="text-[9px]">Shop</span>
                  </button>

                  {/* Toggle Radial Fan */}
                  <button
                    onClick={() => setNav10Expanded(!nav10Expanded)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform ${
                      nav10Expanded 
                        ? "bg-[#8EC5FF] text-[#3B2418] rotate-45" 
                        : "bg-[#3B2418] text-[#FAF5EE]"
                    } shadow-md`}
                  >
                    <Plus className="w-5 h-5" />
                  </button>

                  <button
                    onClick={() => handleTabClick(10, "saved")}
                    className={`flex flex-col items-center p-1 ${activeNavTabs[10] === "saved" ? "text-[#3B2418] font-black" : "text-[#3B2418]/50"}`}
                  >
                    <Heart className="w-4 h-4" />
                    <span className="text-[9px]">Saved</span>
                  </button>

                  <button
                    onClick={() => handleTabClick(10, "account")}
                    className={`flex flex-col items-center p-1 ${activeNavTabs[10] === "account" ? "text-[#3B2418] font-black" : "text-[#3B2418]/50"}`}
                  >
                    <User className="w-4 h-4" />
                    <span className="text-[9px]">You</span>
                  </button>
                </nav>
              </div>
            </div>

          </div>
        </section>

        {/* =========================================================================
            SECTION 2: HAMBURGER MENUS & DRAWER PATTERNS
        ========================================================================= */}
        <section className="bg-white/75 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/80 shadow-[0_12px_40px_rgba(59,36,24,0.06)] mb-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#3B2418]/10 mb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#3B2418] text-[#FAF5EE] flex items-center justify-center font-bold text-sm">
                02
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
            SECTION 3: "THE G COLLECTION" LIVE EXPERIMENT LAB
        ========================================================================= */}
        <section className="bg-white/75 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/80 shadow-[0_12px_40px_rgba(59,36,24,0.06)] mb-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#3B2418]/10 mb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#3B2418] text-[#FAF5EE] flex items-center justify-center font-bold text-sm">
                03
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
            SECTION 4: BRAND COLOR SWATCH LABORATORY
        ========================================================================= */}
        <section className="bg-white/75 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/80 shadow-[0_12px_40px_rgba(59,36,24,0.06)] mb-10">
          <div className="flex items-center gap-2.5 pb-6 border-b border-[#3B2418]/10 mb-6">
            <div className="w-9 h-9 rounded-xl bg-[#3B2418] text-[#FAF5EE] flex items-center justify-center font-bold text-sm">
              04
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
          PINNED MOBILE BOTTOM NAV SIMULATOR (DOCKS TO BOTTOM OF SCREEN)
      ========================================================================= */}
      {pinnedNav !== null && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-4 pointer-events-none flex justify-center animate-in slide-in-from-bottom duration-300">
          <div className="pointer-events-auto w-full max-w-md">
            {/* Nav 1 Pinned with Ultra Glassmorphism & Liquid Sliding Animation */}
            {pinnedNav === 1 && (
              <div className="relative group">
                {/* Luminous Ambient Glow */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#8EC5FF]/30 via-white/40 to-[#C88A4B]/25 blur-xl -z-10 animate-pulse duration-[3000ms]" />

                <nav className="relative w-full rounded-full bg-white/55 backdrop-blur-3xl border border-white/80 shadow-[0_20px_50px_rgba(59,36,24,0.18),inset_0_1px_2px_rgba(255,255,255,0.95)] ring-1 ring-[#3B2418]/8 p-1.5 flex items-center justify-between overflow-hidden">
                  {/* Liquid Sliding Capsule Pill */}
                  <div
                    className="absolute top-1.5 bottom-1.5 rounded-full bg-[#3B2418] shadow-[0_4px_16px_rgba(59,36,24,0.25)] transition-all duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] z-0"
                    style={{
                      width: `calc((100% - 12px) / ${nav1Tabs.length})`,
                      left: `calc(6px + ${nav1ActiveIndex} * ((100% - 12px) / ${nav1Tabs.length}))`
                    }}
                  />

                  {nav1Tabs.map((tab, idx) => {
                    const Icon = tab.icon;
                    const isActive = nav1ActiveIndex === idx;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => handleTabClick(1, tab.id)}
                        className="relative z-10 flex-1 flex flex-col items-center justify-center py-2 rounded-full transition-all duration-300 cursor-pointer select-none group/tab"
                      >
                        <Icon className={`w-4 h-4 transition-all duration-300 ${
                          isActive 
                            ? "text-[#FAF5EE] scale-110 drop-shadow-xs" 
                            : "text-[#3B2418]/65 group-hover/tab:text-[#3B2418] group-hover/tab:scale-105"
                        }`} />
                        <span className={`text-[9px] font-bold mt-0.5 tracking-tight transition-colors duration-300 ${
                          isActive ? "text-[#FAF5EE]" : "text-[#3B2418]/65 group-hover/tab:text-[#3B2418]"
                        }`}>
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            )}

            {/* Nav 2 Pinned */}
            {pinnedNav === 2 && (
              <nav className="w-full rounded-2xl bg-white border border-[#3B2418]/15 shadow-2xl px-3 py-2 flex items-center justify-between relative">
                <button onClick={() => handleTabClick(2, "home")} className="flex flex-col items-center p-1">
                  <Home className={`w-4 h-4 ${activeNavTabs[2] === "home" ? "text-[#3B2418]" : "text-[#3B2418]/50"}`} />
                  <span className="text-[9px] mt-0.5">Home</span>
                </button>
                <button onClick={() => handleTabClick(2, "explore")} className="flex flex-col items-center p-1">
                  <Compass className={`w-4 h-4 ${activeNavTabs[2] === "explore" ? "text-[#3B2418]" : "text-[#3B2418]/50"}`} />
                  <span className="text-[9px] mt-0.5">Explore</span>
                </button>
                <div className="relative -top-5 flex flex-col items-center">
                  <button onClick={() => handleTabClick(2, "center")} className="w-12 h-12 rounded-full bg-[#3B2418] text-[#8EC5FF] flex items-center justify-center shadow-lg ring-4 ring-white">
                    <ShoppingBag className="w-5 h-5 text-[#8EC5FF]" />
                  </button>
                  <span className="text-[9px] font-black uppercase text-[#3B2418] mt-1">Cart</span>
                </div>
                <button onClick={() => handleTabClick(2, "saved")} className="flex flex-col items-center p-1">
                  <Heart className={`w-4 h-4 ${activeNavTabs[2] === "saved" ? "text-[#3B2418]" : "text-[#3B2418]/50"}`} />
                  <span className="text-[9px] mt-0.5">Saved</span>
                </button>
                <button onClick={() => handleTabClick(2, "user")} className="flex flex-col items-center p-1">
                  <User className={`w-4 h-4 ${activeNavTabs[2] === "user" ? "text-[#3B2418]" : "text-[#3B2418]/50"}`} />
                  <span className="text-[9px] mt-0.5">Profile</span>
                </button>
              </nav>
            )}

            {/* Nav 6 Pinned */}
            {pinnedNav === 6 && (
              <nav className="w-full rounded-2xl bg-[#3B2418] text-[#FAF5EE] shadow-[0_12px_40px_rgba(59,36,24,0.4)] p-2.5 flex items-center justify-around border border-[#3B2418]">
                {[
                  { id: "home", label: "Atelier", icon: Home },
                  { id: "shop", label: "Shop", icon: ShoppingBag },
                  { id: "orders", label: "Orders", icon: Package },
                  { id: "bag", label: "Bag", icon: Heart },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeNavTabs[6] === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => handleTabClick(6, tab.id)}
                      className={`flex flex-col items-center justify-center py-1.5 px-3 relative transition-all ${
                        isActive ? "text-[#8EC5FF] scale-105" : "text-[#FAF5EE]/50"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-[9px] font-mono tracking-wider uppercase mt-1">{tab.label}</span>
                      {isActive && <span className="absolute -top-1 text-[8px] text-[#8EC5FF]">✦</span>}
                    </button>
                  );
                })}
              </nav>
            )}

            {/* Other Pinned fallback message */}
            {[3, 4, 5, 7, 8, 9, 10].includes(pinnedNav) && (
              <div className="bg-white/95 backdrop-blur-xl border border-[#3B2418]/15 rounded-2xl p-3 shadow-2xl flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#3B2418]">
                  Nav #{pinnedNav} Active &bull; Test on the gallery cards above
                </span>
                <button
                  onClick={() => setPinnedNav(null)}
                  className="px-3 py-1 rounded-full bg-[#3B2418] text-white text-[10px] font-bold"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}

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
            {["HOME", "COLLECTION", "ARCHIVE ORDER", "ATELIER STORY", "CONCIERGE"].map((name) => (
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
