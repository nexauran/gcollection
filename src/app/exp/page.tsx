"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { 
  FlaskConical, 
  Sparkles, 
  Check, 
  ArrowRight,
  Menu,
  X,
  Compass,
  ShoppingBag,
  Heart,
  User,
  Search,
  ChevronRight,
  Home,
  Package,
  Smartphone,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Trash2,
  Plus,
  Minus
} from "lucide-react";

export default function ExperimentPage() {
  // Dual-Deck State inside Simulator
  const [activeTab, setActiveTab] = useState<"home" | "shop" | "orders" | "saved" | "account" | "about" | "contact" | "cart">("home");
  const [simDrawerOpen, setSimDrawerOpen] = useState(false);
  const [pinnedToScreen, setPinnedToScreen] = useState(false);
  const [cartCount, setCartCount] = useState(2);

  // Bottom Nav 1 Tabs Definition
  const nav1Tabs = [
    { id: "home", label: "Home", icon: Home },
    { id: "shop", label: "Shop", icon: ShoppingBag },
    { id: "orders", label: "Orders", icon: Package },
    { id: "saved", label: "Saved", icon: Heart },
    { id: "account", label: "Account", icon: User },
  ];

  const currentBottomIndex = nav1Tabs.findIndex(t => t.id === activeTab);
  // Default to 0 if viewing a drawer subpage like "about", "contact", or "cart"
  const nav1ActiveIndex = currentBottomIndex >= 0 ? currentBottomIndex : -1;

  const handleTabChange = (tabId: "home" | "shop" | "orders" | "saved" | "account" | "about" | "contact" | "cart") => {
    setActiveTab(tabId);
    setSimDrawerOpen(false);
  };

  return (
    <div className="relative min-h-[100svh] w-full bg-[#F2E8DA] text-[#3B2418] flex flex-col justify-between selection:bg-[#8EC5FF] selection:text-[#3B2418]">
      {/* Floating Capsule Navbar (Standard Desktop & Tablet) */}
      <Navbar />

      {/* Atmospheric Background Ambience */}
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
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-[#3B2418]/10 shadow-2xs text-[11px] font-mono tracking-[0.2em] uppercase text-[#3B2418]/80 mb-3">
            <FlaskConical className="w-3.5 h-3.5 text-[#C88A4B]" />
            <span>DUAL-DECK MOBILE ARCHITECTURE &bull; /EXP</span>
          </div>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-[#3B2418]">
            Strategy 2: Dual-Deck Navigation
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[#3B2418]/70 max-w-xl mx-auto leading-relaxed">
            <strong>Top Floating Capsule Header</strong> stores the G Collection Logo, Cart Count &amp; Hamburger Menu (for About Us &amp; Contact Us). <strong>Bottom Frosted Glass Island</strong> stores high-frequency tabs (Home, Shop, Orders, Saved, Account).
          </p>
        </div>

        {/* =========================================================================
            DUAL-DECK INTERACTIVE SIMULATOR CARD
        ========================================================================= */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/80 shadow-[0_16px_50px_rgba(59,36,24,0.08)] mb-10">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#3B2418]/10 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#3B2418] text-[#FAF5EE] uppercase">
                  LIVE INTERACTIVE
                </span>
                <h2 className="font-black text-lg uppercase text-[#3B2418]">
                  Mobile Device Simulator
                </h2>
              </div>
              <p className="text-xs text-[#3B2418]/65">
                Tap the top <strong>Hamburger</strong> to open About Us &amp; Contact Us. Tap bottom tabs to switch views.
              </p>
            </div>

            {/* Pin to Viewport Toggle Button */}
            <button
              onClick={() => setPinnedToScreen(!pinnedToScreen)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#3B2418] hover:bg-[#8EC5FF] text-[#FAF5EE] hover:text-[#3B2418] text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <Smartphone className="w-4 h-4" />
              <span>{pinnedToScreen ? "Exit Screen Dock Mode" : "Pin Dual-Deck to Your Screen"}</span>
            </button>
          </div>

          {/* Interactive Phone Frame */}
          <div className="flex justify-center items-center py-2">
            <div className="w-full max-w-[360px] sm:max-w-[380px] h-[640px] rounded-[44px] border-[10px] border-[#2A160C] shadow-[0_25px_70px_rgba(59,36,24,0.25)] bg-[#F2E8DA] flex flex-col justify-between overflow-hidden relative">
              
              {/* Phone Status Bar & Dynamic Island */}
              <div className="pt-2 px-6 flex items-center justify-between text-[11px] font-bold text-[#3B2418]/80 select-none z-30 shrink-0">
                <span>9:41</span>
                <div className="w-20 h-4 bg-[#2A160C] rounded-full mx-auto" />
                <div className="flex items-center gap-1 text-[10px]">
                  <span>5G</span>
                  <div className="w-4 h-2 rounded-xs border border-[#3B2418] p-0.5 flex items-center">
                    <div className="w-full h-full bg-[#3B2418] rounded-2xs" />
                  </div>
                </div>
              </div>

              {/* -------------------------------------------------------------
                  TOP DECK: FLOATING CAPSULE HEADER INSIDE PHONE
              ------------------------------------------------------------- */}
              <div className="px-3 pt-2 pb-2 z-20 shrink-0">
                <header className="flex items-center justify-between gap-2">
                  {/* Left Pill: Official Brand Logo */}
                  <button
                    onClick={() => handleTabChange("home")}
                    className="flex items-center justify-center h-10 px-3.5 rounded-full bg-white/90 backdrop-blur-xl border border-white/80 shadow-xs hover:border-[#3B2418]/20 transition-all cursor-pointer"
                  >
                    <img
                      src="/logo.png"
                      alt="G COLLECTION"
                      className="h-6 w-auto object-contain"
                    />
                  </button>

                  {/* Right Pill: Cart & Hamburger Toggle */}
                  <div className="flex items-center h-10 gap-1 px-2.5 rounded-full bg-white/90 backdrop-blur-xl border border-white/80 shadow-xs">
                    {/* Cart Button */}
                    <button
                      onClick={() => handleTabChange("cart")}
                      aria-label="Cart"
                      className="relative p-1.5 rounded-full text-[#3B2418] hover:bg-[#3B2418]/8 transition-colors cursor-pointer"
                      title="Cart"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      {cartCount > 0 && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#8EC5FF] text-[#3B2418] text-[9px] font-black flex items-center justify-center ring-1 ring-white shadow-xs">
                          {cartCount}
                        </span>
                      )}
                    </button>

                    {/* Divider */}
                    <span className="w-px h-3.5 bg-[#3B2418]/15" />

                    {/* Hamburger Button (Opens About Us, Contact Us, Drawer) */}
                    <button
                      onClick={() => setSimDrawerOpen(true)}
                      aria-label="Menu"
                      className="p-1.5 rounded-full text-[#3B2418] hover:bg-[#3B2418]/8 transition-colors cursor-pointer"
                      title="Menu (About Us, Contact Us)"
                    >
                      <Menu className="w-4 h-4" />
                    </button>
                  </div>
                </header>
              </div>

              {/* -------------------------------------------------------------
                  CONTENT VIEWPORT (Dynamically switches view!)
              ------------------------------------------------------------- */}
              <div className="flex-1 overflow-y-auto px-4 py-2 select-none relative">
                
                {/* 1. HOME VIEW */}
                {activeTab === "home" && (
                  <div className="space-y-3.5 animate-in fade-in zoom-in-95 duration-200">
                    <div className="p-4 rounded-2xl bg-white/85 border border-[#3B2418]/10 shadow-2xs text-center">
                      <span className="text-[8.5px] font-mono uppercase tracking-[0.25em] text-[#C88A4B] font-bold">
                        JAIPUR CRAFT ATELIER
                      </span>
                      <h3 className="font-druk-wide text-base text-[#3B2418] mt-1 leading-tight">
                        THE <span className="bg-[#3B2418] text-[#8EC5FF] px-1.5 py-0.5 rounded-xs">G</span> COLLECTION
                      </h3>
                      <p className="text-[10px] text-[#3B2418]/70 mt-1 font-medium">
                        CRAFT &bull; CREATE &bull; GIFT
                      </p>
                      <button
                        onClick={() => handleTabChange("shop")}
                        className="mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#3B2418] text-[#FAF5EE] text-[9px] font-bold uppercase tracking-wider shadow-xs cursor-pointer"
                      >
                        <span>Explore Catalog</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Quick Category Chips */}
                    <div>
                      <span className="block text-[9px] font-mono text-[#3B2418]/50 uppercase tracking-wider mb-1.5 font-bold">
                        Browse Departments
                      </span>
                      <div className="grid grid-cols-2 gap-1.5">
                        {["Art & Craft", "Fine Stationery", "DIY Studio Kits", "Curated Gifts"].map(c => (
                          <div 
                            key={c}
                            onClick={() => handleTabChange("shop")}
                            className="p-2.5 rounded-xl bg-white/70 border border-[#3B2418]/8 text-[10px] font-bold text-[#3B2418] flex items-center justify-between hover:bg-white cursor-pointer transition-colors shadow-2xs"
                          >
                            <span>{c}</span>
                            <ChevronRight className="w-3 h-3 text-[#3B2418]/30" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Featured Item */}
                    <div className="p-3 rounded-2xl bg-white/90 border border-[#3B2418]/10 flex items-center gap-3 shadow-2xs">
                      <div className="w-10 h-10 rounded-xl bg-[#8EC5FF]/30 border border-[#8EC5FF]/50 flex items-center justify-center text-sm shrink-0">
                        ✨
                      </div>
                      <div className="flex-1">
                        <span className="text-[10px] font-bold text-[#3B2418] block leading-tight">Atelier Handmade Wax Seal Kit</span>
                        <span className="text-[9px] font-mono text-[#3B2418]/60">₹899 &bull; Brass Seal &amp; Wax Beads</span>
                      </div>
                      <button 
                        onClick={() => setCartCount(c => c + 1)}
                        className="px-2 py-1 rounded-md bg-[#3B2418] text-white text-[8px] font-bold uppercase shrink-0 cursor-pointer"
                      >
                        + Bag
                      </button>
                    </div>
                  </div>
                )}

                {/* 2. SHOP VIEW */}
                {activeTab === "shop" && (
                  <div className="space-y-3 animate-in fade-in zoom-in-95 duration-200">
                    <div className="p-2 rounded-xl bg-white border border-[#3B2418]/12 flex items-center gap-2 shadow-2xs">
                      <Search className="w-3.5 h-3.5 text-[#3B2418]/40 ml-1" />
                      <span className="text-[10px] text-[#3B2418]/45">Search craft supplies, paper, DIY...</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { name: "Handmade Journal", price: "₹499", tag: "STATIONERY" },
                        { name: "Resin Art Set", price: "₹899", tag: "DIY KIT" },
                        { name: "Drafting Compass", price: "₹1,450", tag: "KEEPSAKE" },
                        { name: "Craft Hamper", price: "₹2,199", tag: "GIFT BOX" },
                      ].map(item => (
                        <div key={item.name} className="p-2.5 rounded-xl bg-white/95 border border-[#3B2418]/10 flex flex-col justify-between shadow-2xs">
                          <div>
                            <span className="text-[7.5px] font-mono text-[#C88A4B] font-bold">{item.tag}</span>
                            <h5 className="font-bold text-[10px] text-[#3B2418] leading-tight mt-0.5">{item.name}</h5>
                          </div>
                          <div className="mt-2.5 flex items-center justify-between pt-1.5 border-t border-[#3B2418]/8">
                            <span className="font-mono text-[9.5px] font-bold text-[#3B2418]">{item.price}</span>
                            <button
                              onClick={() => setCartCount(c => c + 1)}
                              className="text-[8px] font-bold px-2 py-0.5 rounded-md bg-[#3B2418] text-white hover:bg-[#8EC5FF] hover:text-[#3B2418] transition-colors cursor-pointer"
                            >
                              + Add
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3. ORDERS VIEW */}
                {activeTab === "orders" && (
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
                          <span>Crafted &amp; Dispatched from Jaipur</span>
                        </div>
                        <div className="flex items-center gap-2 text-[9px] text-[#3B2418] font-bold">
                          <Package className="w-3.5 h-3.5 text-[#8EC5FF]" />
                          <span>Expected Delivery: Tomorrow, 2:00 PM</span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-[#3B2418]/8 flex items-center justify-between text-[9px]">
                        <span className="text-[#3B2418]/60">2 items &bull; ₹1,798</span>
                        <span className="font-bold text-[#3B2418] underline cursor-pointer">Track Courier</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. SAVED / WISHLIST VIEW */}
                {activeTab === "saved" && (
                  <div className="space-y-2.5 animate-in fade-in zoom-in-95 duration-200">
                    <div className="flex items-center justify-between px-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#3B2418]">
                        Saved Items (2)
                      </span>
                      <span className="text-[9px] font-mono text-[#3B2418]/50">WISHLIST</span>
                    </div>

                    {[
                      { title: "Ceramic Palette Knife Set", price: "₹650" },
                      { title: "Brass Celestial Astrolabe", price: "₹1,450" },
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
                        <button 
                          onClick={() => setCartCount(c => c + 1)}
                          className="px-2.5 py-1 rounded-md bg-[#3B2418] text-[#FAF5EE] text-[8px] font-bold uppercase cursor-pointer"
                        >
                          Move to Bag
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* 5. ACCOUNT VIEW */}
                {activeTab === "account" && (
                  <div className="space-y-2.5 animate-in fade-in zoom-in-95 duration-200">
                    <div className="p-3.5 rounded-2xl bg-white border border-[#3B2418]/12 text-center shadow-2xs">
                      <div className="w-10 h-10 rounded-full bg-[#3B2418] text-[#FAF5EE] font-bold text-sm flex items-center justify-center mx-auto mb-1.5 shadow-xs">
                        G
                      </div>
                      <h5 className="font-bold text-xs text-[#3B2418]">Atelier Collector</h5>
                      <span className="text-[9px] font-mono text-[#3B2418]/60">collector@gcollection.in</span>
                    </div>

                    <div className="bg-white/90 rounded-xl border border-[#3B2418]/10 overflow-hidden divide-y divide-[#3B2418]/8 text-[10px] font-bold text-[#3B2418]">
                      <div onClick={() => handleTabChange("about")} className="p-2.5 flex items-center justify-between hover:bg-[#FAF5EE] cursor-pointer">
                        <span>Our Craft Story &amp; About Us</span>
                        <ChevronRight className="w-3 h-3 text-[#3B2418]/30" />
                      </div>
                      <div onClick={() => handleTabChange("contact")} className="p-2.5 flex items-center justify-between hover:bg-[#FAF5EE] cursor-pointer">
                        <span>Customer Care &amp; WhatsApp Support</span>
                        <ChevronRight className="w-3 h-3 text-[#3B2418]/30" />
                      </div>
                      <div className="p-2.5 flex items-center justify-between hover:bg-[#FAF5EE] cursor-pointer">
                        <span>Shipping Addresses</span>
                        <ChevronRight className="w-3 h-3 text-[#3B2418]/30" />
                      </div>
                    </div>
                  </div>
                )}

                {/* 6. ABOUT US VIEW (Opened from Drawer / Account) */}
                {activeTab === "about" && (
                  <div className="space-y-3 animate-in fade-in zoom-in-95 duration-200">
                    <div className="p-4 rounded-2xl bg-white border border-[#3B2418]/12 shadow-2xs">
                      <span className="text-[8px] font-mono uppercase tracking-[0.25em] text-[#C88A4B] font-bold block mb-1">
                        THE ATELIER STORY
                      </span>
                      <h4 className="font-black text-sm uppercase text-[#3B2418] leading-tight">
                        About G Collection
                      </h4>
                      <p className="text-[10px] text-[#3B2418]/75 mt-2 leading-relaxed">
                        Rooted in the royal craft capital of Jaipur, G Collection is an artisanal haven bringing together creative tools, fine stationery, DIY supplies, and thoughtful keepsakes.
                      </p>
                      
                      <div className="mt-3 pt-3 border-t border-[#3B2418]/8 grid grid-cols-2 gap-2 text-center">
                        <div className="p-2 rounded-xl bg-[#FAF5EE]">
                          <span className="block font-black text-xs text-[#3B2418]">JAIPUR</span>
                          <span className="text-[8px] font-mono text-[#3B2418]/50">ORIGIN STUDIO</span>
                        </div>
                        <div className="p-2 rounded-xl bg-[#FAF5EE]">
                          <span className="block font-black text-xs text-[#3B2418]">PAN-INDIA</span>
                          <span className="text-[8px] font-mono text-[#3B2418]/50">DOORSTEP DELIVERY</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleTabChange("home")}
                      className="w-full py-2 rounded-xl bg-[#3B2418] text-[#FAF5EE] text-[9px] font-bold uppercase tracking-wider text-center cursor-pointer"
                    >
                      &larr; Return to Home
                    </button>
                  </div>
                )}

                {/* 7. CONTACT US VIEW (Opened from Drawer / Account) */}
                {activeTab === "contact" && (
                  <div className="space-y-3 animate-in fade-in zoom-in-95 duration-200">
                    <div className="p-4 rounded-2xl bg-white border border-[#3B2418]/12 shadow-2xs">
                      <span className="text-[8px] font-mono uppercase tracking-[0.25em] text-[#8EC5FF] font-bold block mb-1">
                        CONCIERGE &amp; CARE
                      </span>
                      <h4 className="font-black text-sm uppercase text-[#3B2418] leading-tight">
                        Contact Atelier Support
                      </h4>
                      <p className="text-[10px] text-[#3B2418]/75 mt-1 leading-relaxed">
                        Have a question about an order, custom gift hampers, or craft supplies? We are here to assist.
                      </p>

                      <div className="mt-3 space-y-1.5 text-[10px] font-medium text-[#3B2418]">
                        <div className="p-2 rounded-xl bg-[#FAF5EE] flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 text-[#3B2418]/60" />
                          <span>+91 98290 XXXXX &bull; WhatsApp Available</span>
                        </div>
                        <div className="p-2 rounded-xl bg-[#FAF5EE] flex items-center gap-2">
                          <Mail className="w-3.5 h-3.5 text-[#3B2418]/60" />
                          <span>care@gcollection.in</span>
                        </div>
                        <div className="p-2 rounded-xl bg-[#FAF5EE] flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-[#3B2418]/60" />
                          <span>Mon &ndash; Sat &bull; 10:00 AM &ndash; 7:00 PM</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleTabChange("home")}
                      className="w-full py-2 rounded-xl bg-[#3B2418] text-[#FAF5EE] text-[9px] font-bold uppercase tracking-wider text-center cursor-pointer"
                    >
                      &larr; Return to Home
                    </button>
                  </div>
                )}

                {/* 8. CART VIEW (Opened from Top Right Bag Pill) */}
                {activeTab === "cart" && (
                  <div className="space-y-3 animate-in fade-in zoom-in-95 duration-200">
                    <div className="flex items-center justify-between px-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#3B2418]">
                        Your Atelier Bag ({cartCount})
                      </span>
                      <button 
                        onClick={() => setCartCount(0)}
                        className="text-[9px] font-mono text-rose-600 font-bold"
                      >
                        Clear
                      </button>
                    </div>

                    {cartCount === 0 ? (
                      <div className="p-6 rounded-2xl bg-white text-center border border-[#3B2418]/10">
                        <ShoppingBag className="w-8 h-8 text-[#3B2418]/30 mx-auto mb-2" />
                        <span className="text-xs font-bold text-[#3B2418] block">Your Bag is Empty</span>
                        <p className="text-[9px] text-[#3B2418]/60 mt-1">Discover handcrafted supplies in our catalog.</p>
                        <button
                          onClick={() => handleTabChange("shop")}
                          className="mt-3 px-4 py-1.5 rounded-full bg-[#3B2418] text-white text-[9px] font-bold uppercase"
                        >
                          Explore Shop
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="p-3 rounded-2xl bg-white border border-[#3B2418]/10 space-y-2.5">
                          <div className="flex items-center justify-between">
                            <div>
                              <h6 className="font-bold text-[10px] text-[#3B2418]">Handmade Cotton Rag Journal</h6>
                              <span className="font-mono text-[9px] text-[#3B2418]/60">₹499 &times; 1</span>
                            </div>
                            <span className="font-mono text-[10px] font-bold text-[#3B2418]">₹499</span>
                          </div>
                          <div className="flex items-center justify-between pt-2 border-t border-[#3B2418]/8">
                            <div>
                              <h6 className="font-bold text-[10px] text-[#3B2418]">Atelier Acrylic Pigment Kit</h6>
                              <span className="font-mono text-[9px] text-[#3B2418]/60">₹1,299 &times; 1</span>
                            </div>
                            <span className="font-mono text-[10px] font-bold text-[#3B2418]">₹1,299</span>
                          </div>
                        </div>

                        {/* Order Summary */}
                        <div className="p-3 rounded-2xl bg-white/70 border border-[#3B2418]/10 text-[10px] space-y-1">
                          <div className="flex justify-between text-[#3B2418]/70">
                            <span>Subtotal:</span>
                            <span className="font-mono font-bold">₹1,798</span>
                          </div>
                          <div className="flex justify-between text-emerald-800 font-bold">
                            <span>Pan-India Delivery:</span>
                            <span>FREE</span>
                          </div>
                          <div className="flex justify-between font-black text-xs text-[#3B2418] pt-1.5 border-t border-[#3B2418]/10">
                            <span>Total Payable:</span>
                            <span className="font-mono">₹1,798</span>
                          </div>
                        </div>

                        <button className="w-full py-2.5 rounded-xl bg-[#3B2418] text-[#FAF5EE] text-[10px] font-bold uppercase tracking-wider text-center shadow-md cursor-pointer">
                          Proceed to Checkout &rarr;
                        </button>
                      </>
                    )}
                  </div>
                )}

              </div>

              {/* -------------------------------------------------------------
                  BOTTOM DOCK: NAV 01 (ULTRA GLASSMORPHISM & LIQUID SPRING)
              ------------------------------------------------------------- */}
              <div className="p-2.5 pb-4 bg-gradient-to-t from-[#F2E8DA] via-[#F2E8DA]/95 to-transparent z-20 shrink-0">
                <div className="relative group">
                  {/* Ambient Luminous Glass Halo */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#8EC5FF]/30 via-white/40 to-[#C88A4B]/25 blur-md -z-10" />

                  <nav className="relative w-full rounded-full bg-white/60 backdrop-blur-3xl border border-white/80 shadow-[0_12px_30px_rgba(59,36,24,0.15),inset_0_1px_2px_rgba(255,255,255,0.95)] ring-1 ring-[#3B2418]/8 p-1 flex items-center justify-between overflow-hidden">
                    {/* Liquid Sliding Active Capsule Pill */}
                    {nav1ActiveIndex >= 0 && (
                      <div 
                        className="absolute top-1 bottom-1 rounded-full bg-[#3B2418] shadow-[0_4px_12px_rgba(59,36,24,0.22)] transition-all duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] z-0"
                        style={{
                          width: `calc((100% - 8px) / ${nav1Tabs.length})`,
                          left: `calc(4px + ${nav1ActiveIndex} * ((100% - 8px) / ${nav1Tabs.length}))`
                        }}
                      />
                    )}

                    {nav1Tabs.map((tab, idx) => {
                      const Icon = tab.icon;
                      const isActive = nav1ActiveIndex === idx;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => handleTabChange(tab.id as any)}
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

              {/* -------------------------------------------------------------
                  SIMULATED ATELIER SIDE DRAWER (Opens when Hamburger tapped!)
              ------------------------------------------------------------- */}
              {simDrawerOpen && (
                <div className="absolute inset-0 z-40 flex">
                  {/* Backdrop */}
                  <div 
                    onClick={() => setSimDrawerOpen(false)}
                    className="absolute inset-0 bg-[#2A160C]/60 backdrop-blur-xs animate-in fade-in duration-200 cursor-pointer"
                  />

                  {/* Drawer Content */}
                  <div className="relative ml-auto w-[82%] h-full bg-[#FAF5EE] shadow-2xl flex flex-col justify-between p-5 border-l border-[#3B2418]/15 z-50 animate-in slide-in-from-right duration-300">
                    <div>
                      {/* Drawer Header */}
                      <div className="flex items-center justify-between pb-3.5 border-b border-[#3B2418]/10">
                        <div className="flex items-center gap-1.5">
                          <div className="w-6 h-6 rounded bg-[#3B2418] text-[#FAF5EE] font-bold text-xs flex items-center justify-center">
                            G
                          </div>
                          <div>
                            <span className="font-druk-wide text-[9px] text-[#3B2418] block leading-none">ATELIER MENU</span>
                            <span className="text-[7.5px] font-mono text-[#3B2418]/50">JAIPUR STUDIO</span>
                          </div>
                        </div>
                        <button
                          onClick={() => setSimDrawerOpen(false)}
                          className="w-6 h-6 rounded-full bg-[#3B2418]/8 flex items-center justify-center hover:bg-[#3B2418] hover:text-white"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Navigation Links (Includes About Us & Contact Us!) */}
                      <div className="mt-4 space-y-1">
                        {[
                          { id: "home", label: "HOME", sub: "Atelier Frontpage", index: "01" },
                          { id: "shop", label: "CATALOG", sub: "All Collections", index: "02" },
                          { id: "orders", label: "MY ORDER", sub: "Track Delivery", index: "03" },
                          { id: "about", label: "ABOUT US", sub: "Jaipur Craft Story & Roots", index: "04", highlight: true },
                          { id: "contact", label: "CONTACT US", sub: "Concierge & Support", index: "05", highlight: true },
                        ].map((link) => (
                          <div
                            key={link.id}
                            onClick={() => handleTabChange(link.id as any)}
                            className={`p-2.5 rounded-xl flex items-center justify-between cursor-pointer transition-colors ${
                              link.highlight ? "bg-[#8EC5FF]/20 border border-[#8EC5FF]/40" : "hover:bg-white"
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-[9px] font-mono text-[#3B2418]/40 font-bold">{link.index}</span>
                              <div>
                                <span className="font-black text-[11px] text-[#3B2418] block leading-tight">{link.label}</span>
                                <span className="text-[8px] font-mono text-[#3B2418]/60">{link.sub}</span>
                              </div>
                            </div>
                            <ChevronRight className="w-3 h-3 text-[#3B2418]/40" />
                          </div>
                        ))}
                      </div>

                      {/* Quick Department Tags */}
                      <div className="mt-4 pt-3 border-t border-[#3B2418]/10">
                        <span className="block text-[8px] font-mono uppercase text-[#3B2418]/50 font-bold mb-1.5">
                          Direct Categories
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {["Art & Craft", "Stationery", "DIY Kits", "Gifts"].map(cat => (
                            <button
                              key={cat}
                              onClick={() => handleTabChange("shop")}
                              className="px-2 py-1 rounded-md bg-white border border-[#3B2418]/10 text-[8.5px] font-bold text-[#3B2418]"
                            >
                              {cat}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Drawer Footer */}
                    <div className="pt-3 border-t border-[#3B2418]/10 text-center">
                      <span className="text-[8px] font-mono text-[#3B2418]/50 block">G COLLECTION &bull; EST. 2024</span>
                      <span className="text-[8px] text-[#3B2418]/70 block font-bold mt-0.5">+91 98290 XXXXX &bull; care@gcollection.in</span>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>

        {/* Quick Navigation Footer */}
        <div className="flex items-center justify-between text-xs text-[#3B2418]/60 pt-4 border-t border-[#3B2418]/10">
          <Link href="/" className="inline-flex items-center gap-1 font-bold hover:text-[#3B2418]">
            <span>&larr; Return to Homepage</span>
          </Link>
          <span className="font-mono text-[10px]">G COLLECTION &bull; DUAL-DECK SPECIFICATION</span>
        </div>

      </main>

      {/* =========================================================================
          SCREEN PINNED DUAL-DECK MODE (Docks to your real browser viewport!)
      ========================================================================= */}
      {pinnedToScreen && (
        <>
          {/* Top Floating Capsule Header pinned to viewport */}
          <div className="fixed top-0 left-0 right-0 z-50 pt-3 px-4 flex justify-center animate-in slide-in-from-top duration-300">
            <header className="w-full max-w-md flex items-center justify-between gap-2">
              <Link
                href="/"
                className="flex items-center justify-center h-11 px-4 rounded-full bg-white/95 backdrop-blur-2xl border border-white/80 shadow-[0_8px_30px_rgba(59,36,24,0.12)] shrink-0"
              >
                <img src="/logo.png" alt="G COLLECTION" className="h-7 w-auto object-contain" />
              </Link>

              <div className="flex items-center h-11 gap-1 px-3 rounded-full bg-white/95 backdrop-blur-2xl border border-white/80 shadow-[0_8px_30px_rgba(59,36,24,0.12)]">
                <Link
                  href="/cart"
                  className="relative p-2 rounded-full text-[#3B2418]"
                  title="Cart"
                >
                  <ShoppingBag className="w-4 h-4" />
                  {cartCount > 0 && (
                    <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-[#8EC5FF] text-[#3B2418] text-[9px] font-black flex items-center justify-center ring-1 ring-white">
                      {cartCount}
                    </span>
                  )}
                </Link>
                <span className="w-px h-3.5 bg-[#3B2418]/15" />
                <button
                  onClick={() => setSimDrawerOpen(true)}
                  className="p-2 rounded-full text-[#3B2418]"
                  title="Menu"
                >
                  <Menu className="w-4 h-4" />
                </button>
              </div>
            </header>
          </div>

          {/* Bottom Glass Island pinned to viewport */}
          <div className="fixed bottom-0 left-0 right-0 z-50 p-4 pointer-events-none flex justify-center animate-in slide-in-from-bottom duration-300">
            <div className="pointer-events-auto w-full max-w-md relative group">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#8EC5FF]/30 via-white/40 to-[#C88A4B]/25 blur-xl -z-10" />

              <nav className="relative w-full rounded-full bg-white/60 backdrop-blur-3xl border border-white/80 shadow-[0_20px_50px_rgba(59,36,24,0.18),inset_0_1px_2px_rgba(255,255,255,0.95)] ring-1 ring-[#3B2418]/8 p-1.5 flex items-center justify-between overflow-hidden">
                {nav1ActiveIndex >= 0 && (
                  <div
                    className="absolute top-1.5 bottom-1.5 rounded-full bg-[#3B2418] shadow-[0_4px_16px_rgba(59,36,24,0.25)] transition-all duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] z-0"
                    style={{
                      width: `calc((100% - 12px) / ${nav1Tabs.length})`,
                      left: `calc(6px + ${nav1ActiveIndex} * ((100% - 12px) / ${nav1Tabs.length}))`
                    }}
                  />
                )}

                {nav1Tabs.map((tab, idx) => {
                  const Icon = tab.icon;
                  const isActive = nav1ActiveIndex === idx;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => handleTabChange(tab.id as any)}
                      className="relative z-10 flex-1 flex flex-col items-center justify-center py-2 rounded-full transition-all duration-300 cursor-pointer select-none"
                    >
                      <Icon className={`w-4 h-4 transition-all duration-300 ${
                        isActive ? "text-[#FAF5EE] scale-110 drop-shadow-xs" : "text-[#3B2418]/65 hover:text-[#3B2418]"
                      }`} />
                      <span className={`text-[9px] font-bold mt-0.5 tracking-tight transition-colors duration-300 ${
                        isActive ? "text-[#FAF5EE]" : "text-[#3B2418]/65"
                      }`}>
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>
        </>
      )}

    </div>
  );
}
