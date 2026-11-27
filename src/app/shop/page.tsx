"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import { Sparkles, ShoppingBag, Heart, Filter, Check } from "lucide-react";

const CATEGORIES = [
  "All",
  "Art & Craft Supplies",
  "DIY Essentials",
  "Stationery",
  "Gifts & Accessories",
  "Lifestyle Products",
  "Everyday Essentials",
];

const PRODUCTS = [
  {
    id: 1,
    title: "Master Artist Bristle Brushes (Set of 8)",
    category: "Art & Craft Supplies",
    price: 649,
    image: "/hero/hero-bg-2.jpg",
    tag: "Bestseller",
    rating: "4.9",
  },
  {
    id: 2,
    title: "Espresso Linen Hardbound Journal (180 GSM)",
    category: "Stationery",
    price: 499,
    image: "/hero/hero-bg-3.jpg",
    tag: "Trending",
    rating: "5.0",
  },
  {
    id: 3,
    title: "Slow-Craft Macrame Hanging Planter Kit",
    category: "DIY Essentials",
    price: 599,
    image: "/hero/hero-bg-4.jpg",
    tag: "Beginner Friendly",
    rating: "4.8",
  },
  {
    id: 4,
    title: "Botanical Brass Wax Seal & Stamp Kit",
    category: "Gifts & Accessories",
    price: 799,
    image: "/hero/hero-bg-9.jpg",
    tag: "Gift Ready",
    rating: "4.9",
  },
  {
    id: 5,
    title: "Studio Heavy-Body Acrylic Paints (12 Tubes)",
    category: "Art & Craft Supplies",
    price: 899,
    image: "/hero/hero-bg-1.jpg",
    tag: "Popular",
    rating: "4.9",
  },
  {
    id: 6,
    title: "Handmade Cotton Deckle-Edge Envelopes",
    category: "Stationery",
    price: 349,
    image: "/hero/hero-bg-5.jpg",
    tag: "Eco Friendly",
    rating: "4.7",
  },
  {
    id: 7,
    title: "Artisan Terracotta Planter & Saucer",
    category: "Lifestyle Products",
    price: 549,
    image: "/hero/hero-bg-6.jpg",
    tag: "Handcrafted",
    rating: "4.8",
  },
  {
    id: 8,
    title: "Minimalist Brass Ruler & Geometry Set",
    category: "Everyday Essentials",
    price: 399,
    image: "/hero/hero-bg-8.jpg",
    tag: "Precision",
    rating: "4.9",
  },
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [addedId, setAddedId] = useState<number | null>(null);

  const filteredProducts =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const handleAddToCart = (id: number) => {
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1600);
  };

  return (
    <div className="min-h-screen bg-[#F2E8DA] text-[#3B2418] flex flex-col selection:bg-[#8EC5FF] selection:text-[#3B2418]">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-8 pt-28 sm:pt-36 pb-16">
        {/* Page Title & Breadcrumb */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 border border-white/80 ring-1 ring-[#3B2418]/5 shadow-2xs mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8EC5FF]" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] font-extrabold text-[#3B2418]">
              DISCOVER OUR CATALOGUE
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-[#3B2418]">
            The Collection
          </h1>

          <p className="mt-2 text-xs sm:text-sm md:text-base text-[#3B2418]/75 leading-relaxed font-medium">
            Explore mindful craft supplies, deckle-edge journals, DIY kits, and curated lifestyle essentials designed to inspire your everyday creations.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none justify-start sm:justify-center">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 shrink-0 cursor-pointer ${
                  isSelected
                    ? "bg-[#3B2418] text-[#F2E8DA] shadow-sm"
                    : "bg-white/60 text-[#3B2418] hover:bg-white border border-[#3B2418]/10"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const isAdded = addedId === product.id;

            return (
              <div
                key={product.id}
                className="group relative bg-[#FAF5EE] rounded-3xl p-3 sm:p-4 border border-[#3B2418]/10 hover:border-[#3B2418]/25 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Product Image Frame */}
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-white mb-3.5">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Badge */}
                  <span className="absolute top-2.5 left-2.5 text-[9px] px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-[#3B2418] font-bold uppercase tracking-wider shadow-2xs">
                    {product.tag}
                  </span>
                  {/* Rating */}
                  <span className="absolute bottom-2.5 right-2.5 text-[10px] px-2 py-0.5 rounded-full bg-[#3B2418]/85 backdrop-blur-md text-[#F2E8DA] font-semibold">
                    ★ {product.rating}
                  </span>
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#3B2418]/60">
                      {product.category}
                    </span>
                    <h2 className="text-sm font-bold text-[#3B2418] mt-1 leading-snug line-clamp-2">
                      {product.title}
                    </h2>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#3B2418]/10 flex items-center justify-between">
                    <span className="text-base font-extrabold text-[#3B2418]">
                      ₹{product.price}
                    </span>

                    <button
                      onClick={() => handleAddToCart(product.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                        isAdded
                          ? "bg-emerald-600 text-white"
                          : "bg-[#3B2418] text-[#F2E8DA] hover:bg-[#8EC5FF] hover:text-[#3B2418]"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
