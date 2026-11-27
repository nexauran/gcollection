"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Heart, ShoppingBag, ArrowRight } from "lucide-react";

export default function WishlistPage() {
  return (
    <div className="min-h-screen bg-[#F2E8DA] text-[#3B2418] flex flex-col selection:bg-[#8EC5FF] selection:text-[#3B2418]">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 pt-28 sm:pt-36 pb-16 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-3xl bg-[#FAF5EE] border border-[#3B2418]/10 shadow-xs flex items-center justify-center mb-5">
          <Heart className="w-8 h-8 text-[#3B2418]/60" />
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-[#3B2418]">
          Your Wishlist is Empty
        </h1>

        <p className="mt-2 text-xs sm:text-sm text-[#3B2418]/75 max-w-md leading-relaxed font-medium">
          Explore our collection of mindful art supplies, handbound journals, and craft kits, and save your favourite finds for later.
        </p>

        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#3B2418] text-[#F2E8DA] hover:bg-[#8EC5FF] hover:text-[#3B2418] font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-sm"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Explore The Collection</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </main>
    </div>
  );
}
