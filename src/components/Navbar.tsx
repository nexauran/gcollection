"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ArrowRight,
  Sparkles,
  Package,
  Phone,
  Info,
  Home as HomeIcon,
  ChevronRight,
  Sun,
  Moon,
  HelpCircle,
  LayoutGrid,
} from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const [wishlistCount] = useState(0);
  const [cartCount] = useState(0);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Load saved theme on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("gcollection_theme") as "light" | "dark" | null;
      if (savedTheme) {
        setTheme(savedTheme);
        if (savedTheme === "dark") {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      }
    }
  }, []);

  const toggleTheme = (newTheme: "light" | "dark") => {
    setTheme(newTheme);
    if (typeof window !== "undefined") {
      localStorage.setItem("gcollection_theme", newTheme);
      if (newTheme === "dark") {
        document.documentElement.classList.add("dark");
        document.body.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
        document.body.classList.remove("dark");
      }
    }
  };

  // Close menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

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
    <>
      <header className="fixed top-0 left-0 right-0 z-40 pt-3 sm:pt-6 px-3.5 sm:px-6 md:px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          {/* 1. Left Pill: Official G Collection Logo (Enlarged & Symmetrical) */}
          <Link
            href="/"
            className="group flex items-center justify-center h-11 sm:h-12 px-4 sm:px-5 rounded-full bg-white/80 dark:bg-[#24150E]/85 hover:bg-white dark:hover:bg-[#2C1910] backdrop-blur-xl border border-white/80 dark:border-white/10 hover:border-[#3B2418]/20 ring-1 ring-[#3B2418]/5 dark:ring-white/10 shadow-[0_8px_30px_rgb(59,36,24,0.06)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)] transition-all duration-300 shrink-0"
          >
            <img
              src="/logo.png"
              alt="G COLLECTION"
              className="h-8 sm:h-9 w-auto max-w-[125px] sm:max-w-[145px] object-contain transition-transform duration-300 group-hover:scale-105 filter drop-shadow-2xs"
            />
          </Link>

          {/* 2. Center Pill: Direct Navigation Links */}
          <nav className="hidden lg:flex items-center h-11 sm:h-12 gap-1 px-2 rounded-full bg-white/55 dark:bg-[#24150E]/75 backdrop-blur-xl border border-white/80 dark:border-white/10 shadow-[0_8px_30px_rgb(59,36,24,0.06)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)] ring-1 ring-[#3B2418]/5 dark:ring-white/10">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? "bg-[#3B2418] text-[#F2E8DA] shadow-sm"
                      : "text-[#3B2418]/85 dark:text-[#FAF5EE]/85 hover:text-[#3B2418] dark:hover:text-[#FAF5EE] hover:bg-[#3B2418]/5 dark:hover:bg-white/10"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* 3. Right Pill: Actions (Wishlist, Cart, Account, Hamburger) */}
          <div className="flex items-center">
            <div className="flex items-center h-11 sm:h-12 gap-1 sm:gap-2 px-2 sm:px-3 rounded-full bg-white/80 dark:bg-[#24150E]/85 backdrop-blur-xl border border-white/80 dark:border-white/10 shadow-[0_8px_30px_rgb(59,36,24,0.06)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)] ring-1 ring-[#3B2418]/5 dark:ring-white/10 shrink-0">
              {/* Wishlist Icon (Desktop only) */}
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className={`hidden lg:flex relative p-2 rounded-full transition-all duration-200 group ${
                  pathname === "/wishlist"
                    ? "bg-[#3B2418] text-[#F2E8DA]"
                    : "text-[#3B2418] dark:text-[#FAF5EE] hover:bg-[#3B2418]/8 dark:hover:bg-white/10"
                }`}
                title="Wishlist"
              >
                <Heart className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#8EC5FF] ring-1 ring-white" />
                )}
              </Link>

              {/* Divider (Desktop only) */}
              <span className="hidden lg:block w-px h-4 bg-[#3B2418]/15 dark:bg-white/15" />

              {/* Cart Icon (Visible on Both Desktop & Mobile) */}
              <Link
                href="/cart"
                aria-label="Cart"
                className={`relative p-2 rounded-full transition-all duration-200 group ${
                  pathname === "/cart"
                    ? "bg-[#3B2418] text-[#F2E8DA]"
                    : "text-[#3B2418] dark:text-[#FAF5EE] hover:bg-[#3B2418]/8 dark:hover:bg-white/10"
                }`}
                title="Shopping Cart"
              >
                <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#8EC5FF] ring-1 ring-white" />
                )}
              </Link>

              {/* Divider (Desktop only) */}
              <span className="hidden lg:block w-px h-4 bg-[#3B2418]/15 dark:bg-white/15" />

              {/* Login / User Icon (Desktop only) */}
              <Link
                href="/account"
                aria-label="Login / Account"
                className={`hidden lg:flex p-2 rounded-full transition-all duration-200 group ${
                  pathname === "/account"
                    ? "bg-[#3B2418] text-[#F2E8DA]"
                    : "text-[#3B2418] dark:text-[#FAF5EE] hover:bg-[#3B2418]/8 dark:hover:bg-white/10"
                }`}
                title="Sign In / Account"
              >
                <User className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
              </Link>

              {/* Mobile Divider & Touch-Friendly Hamburger Menu Toggle */}
              <div className="lg:hidden flex items-center">
                <span className="w-px h-4 bg-[#3B2418]/15 dark:bg-white/15 mr-0.5" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Open navigation menu"
                  aria-expanded={mobileMenuOpen}
                  className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full text-[#3B2418] dark:text-[#FAF5EE] hover:bg-[#3B2418]/10 dark:hover:bg-white/10 active:bg-[#3B2418]/20 transition-all duration-150 cursor-pointer select-none touch-manipulation"
                >
                  <Menu className="w-5 h-5 pointer-events-none" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* =========================================================================
          LUXURY EDITORIAL ATELIER MOBILE SIDE DRAWER (Smooth Sliding Animation)
      ========================================================================= */}
      <div
        className={`lg:hidden fixed inset-0 z-50 ${
          mobileMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Frosted Dark Backdrop Blur Overlay with Smooth Fade */}
        <div
          onClick={() => setMobileMenuOpen(false)}
          className={`fixed inset-0 bg-[#2A160C]/60 backdrop-blur-sm cursor-pointer transition-opacity duration-300 ease-out ${
            mobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        />

        {/* Luxury Atelier Drawer (Smoothly Slides from Right with Fluid Curve) */}
        <div
          className={`fixed top-0 right-0 bottom-0 w-[84vw] max-w-[340px] bg-[#FAF5EE] dark:bg-[#20140D] text-[#3B2418] dark:text-[#FAF5EE] rounded-l-[32px] border-l border-white/80 dark:border-white/10 shadow-[-16px_0_50px_rgba(59,36,24,0.35)] flex flex-col justify-between p-6 z-10 overflow-y-auto transform transition-transform duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform ${
            mobileMenuOpen ? "translate-x-0 pointer-events-auto" : "translate-x-full pointer-events-none"
          }`}
        >
          
          {/* Top Section: Header & Nav Rows */}
          <div className="flex flex-col">
            
            {/* Header Bar: Brand Logo & Frosted Close Button */}
            <div className="flex items-center justify-between pb-5 border-b border-[#3B2418]/10 dark:border-white/10">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center"
              >
                <img
                  src="/logo.png"
                  alt="G COLLECTION"
                  className="h-7 w-auto object-contain filter drop-shadow-2xs"
                />
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="w-10 h-10 rounded-full bg-white/80 dark:bg-white/10 hover:bg-white text-[#3B2418] dark:text-[#FAF5EE] border border-[#3B2418]/10 dark:border-white/10 shadow-2xs flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95 touch-manipulation"
              >
                <X className="w-5 h-5 pointer-events-none" />
              </button>
            </div>

            {/* Menu Directory Tagline */}
            <div className="flex items-center justify-between pt-3 pb-2 text-[9px] font-mono uppercase tracking-[0.22em] text-[#3B2418]/50 dark:text-[#FAF5EE]/50 font-semibold">
              <span>MENU</span>
              <span>ATELIER DIRECTORY</span>
            </div>

            {/* Elevated Editorial Navigation Links: Contact Us, Categories, About Us, Help & Support */}
            <nav className="flex flex-col gap-1.5 pt-1">
              {/* 1. Contact Us */}
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`group relative flex items-center justify-between px-3.5 py-3 rounded-2xl transition-all duration-200 ${
                  pathname === "/contact"
                    ? "bg-[#3B2418] text-[#FAF5EE] shadow-[0_8px_20px_rgba(59,36,24,0.2)]"
                    : "text-[#3B2418] dark:text-[#FAF5EE] hover:bg-white/80 dark:hover:bg-white/10 hover:translate-x-1"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#8EC5FF]/15 border border-[#8EC5FF]/25 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#8EC5FF]" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-black tracking-[0.12em] uppercase leading-none">
                      Contact Us
                    </span>
                    <span className="text-[9.5px] mt-1 leading-none font-medium opacity-60">
                      Concierge, WhatsApp & Care
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#8EC5FF] group-hover:translate-x-1 transition-transform" />
              </Link>

              {/* 2. Categories */}
              <div className="flex flex-col rounded-2xl bg-white/40 dark:bg-white/5 border border-[#3B2418]/5 dark:border-white/5 p-2.5">
                <Link
                  href="/shop"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-1 py-1 text-[#3B2418] dark:text-[#FAF5EE] group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#8EC5FF]/15 border border-[#8EC5FF]/25 flex items-center justify-center shrink-0">
                      <LayoutGrid className="w-4 h-4 text-[#8EC5FF]" />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-xs font-black tracking-[0.12em] uppercase leading-none">
                        Categories
                      </span>
                      <span className="text-[9.5px] mt-1 leading-none font-medium opacity-60">
                        Art, Stationery & DIY Essentials
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#8EC5FF]/30 text-[#3B2418] dark:text-[#8EC5FF]">
                      6 Collections
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#8EC5FF] group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>

                {/* Category Chips */}
                <div className="flex flex-wrap gap-1.5 mt-2.5 pt-2 border-t border-[#3B2418]/8 dark:border-white/8">
                  {quickCategories.map((cat) => (
                    <Link
                      key={cat.name}
                      href={cat.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-2.5 py-1 rounded-full bg-white/80 dark:bg-white/10 hover:bg-white text-[10px] font-bold text-[#3B2418] dark:text-[#FAF5EE] hover:text-[#8EC5FF] transition-colors shadow-2xs"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* 3. About Us */}
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className={`group relative flex items-center justify-between px-3.5 py-3 rounded-2xl transition-all duration-200 ${
                  pathname === "/about"
                    ? "bg-[#3B2418] text-[#FAF5EE] shadow-[0_8px_20px_rgba(59,36,24,0.2)]"
                    : "text-[#3B2418] dark:text-[#FAF5EE] hover:bg-white/80 dark:hover:bg-white/10 hover:translate-x-1"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#8EC5FF]/15 border border-[#8EC5FF]/25 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-[#8EC5FF]" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-black tracking-[0.12em] uppercase leading-none">
                      About Us
                    </span>
                    <span className="text-[9.5px] mt-1 leading-none font-medium opacity-60">
                      Jaipur Craft Roots & Story
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#8EC5FF] group-hover:translate-x-1 transition-transform" />
              </Link>

              {/* 4. Help and Support */}
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`group relative flex items-center justify-between px-3.5 py-3 rounded-2xl transition-all duration-200 ${
                  pathname === "/contact#help"
                    ? "bg-[#3B2418] text-[#FAF5EE] shadow-[0_8px_20px_rgba(59,36,24,0.2)]"
                    : "text-[#3B2418] dark:text-[#FAF5EE] hover:bg-white/80 dark:hover:bg-white/10 hover:translate-x-1"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#8EC5FF]/15 border border-[#8EC5FF]/25 flex items-center justify-center shrink-0">
                    <HelpCircle className="w-4 h-4 text-[#8EC5FF]" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-black tracking-[0.12em] uppercase leading-none">
                      Help & Support
                    </span>
                    <span className="text-[9.5px] mt-1 leading-none font-medium opacity-60">
                      Track Orders, Shipping & FAQs
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#8EC5FF] group-hover:translate-x-1 transition-transform" />
              </Link>
            </nav>
          </div>

          {/* Bottom Actions: 5. Dark & Light Mode Buttons + Hallmark */}
          <div className="pt-4 mt-5 border-t border-[#3B2418]/10 dark:border-white/10 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#3B2418]/50 dark:text-[#FAF5EE]/50 font-bold">
                APPEARANCE
              </span>
              <span className="text-[9px] font-mono text-[#3B2418]/50 dark:text-[#FAF5EE]/50 uppercase">
                {theme === "dark" ? "Dark Theme" : "Light Theme"}
              </span>
            </div>

            {/* 5. Dark and Light Mode Buttons */}
            <div className="relative p-1 rounded-full bg-[#3B2418]/8 dark:bg-white/10 border border-[#3B2418]/10 dark:border-white/10 flex items-center">
              <div
                className="absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-[#3B2418] dark:bg-[#8EC5FF] shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] pointer-events-none"
                style={{
                  transform: theme === "dark" ? "translateX(calc(100% + 4px))" : "translateX(2px)",
                }}
              />

              <button
                type="button"
                onClick={() => toggleTheme("light")}
                className={`relative z-10 flex-1 py-2 rounded-full flex items-center justify-center gap-1.5 text-xs font-bold transition-colors duration-200 cursor-pointer select-none active:scale-95 ${
                  theme === "light"
                    ? "text-[#FAF5EE]"
                    : "text-[#3B2418]/70 hover:text-[#3B2418] dark:text-[#FAF5EE]/70"
                }`}
              >
                <Sun className="w-3.5 h-3.5 text-[#8EC5FF]" />
                <span>Light</span>
              </button>

              <button
                type="button"
                onClick={() => toggleTheme("dark")}
                className={`relative z-10 flex-1 py-2 rounded-full flex items-center justify-center gap-1.5 text-xs font-bold transition-colors duration-200 cursor-pointer select-none active:scale-95 ${
                  theme === "dark"
                    ? "text-[#180E09]"
                    : "text-[#3B2418]/70 hover:text-[#3B2418] dark:text-[#FAF5EE]/70"
                }`}
              >
                <Moon className={`w-3.5 h-3.5 ${theme === "dark" ? "text-[#180E09]" : "text-[#8EC5FF]"}`} />
                <span>Dark</span>
              </button>
            </div>

            {/* Free Pan-India Delivery Ribbon */}
            <div className="pt-1 text-center text-[10px] text-[#3B2418]/65 dark:text-[#FAF5EE]/65 font-medium flex items-center justify-center gap-1.5">
              <span className="text-[#8EC5FF]">&bull;</span>
              <span>Free Pan-India Delivery over ₹999</span>
              <span className="text-[#8EC5FF]">&bull;</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
