"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { ShoppingBag, ArrowRight, Trash2, Plus, Minus, ShieldCheck } from "lucide-react";

export default function CartPage() {
  const [items, setItems] = useState([
    {
      id: 1,
      title: "Master Artist Bristle Brushes (Set of 8)",
      category: "Art & Craft Supplies",
      price: 649,
      quantity: 1,
      image: "/hero/hero-bg-2.jpg",
    },
    {
      id: 2,
      title: "Espresso Linen Hardbound Journal (180 GSM)",
      category: "Stationery",
      price: 499,
      quantity: 1,
      image: "/hero/hero-bg-3.jpg",
    },
  ]);

  const updateQuantity = (id: number, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as typeof items
    );
  };

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const freeShippingThreshold = 999;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <div className="min-h-screen bg-[#F2E8DA] text-[#3B2418] flex flex-col selection:bg-[#8EC5FF] selection:text-[#3B2418]">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 md:px-8 pt-28 sm:pt-36 pb-16">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#3B2418]">
            Your Shopping Bag
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#3B2418]/70">
            {items.length > 0 ? `${items.length} curated item(s) selected` : "Your bag is currently empty"}
          </p>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-16 flex flex-col items-center">
            <div className="w-16 h-16 rounded-3xl bg-[#FAF5EE] border border-[#3B2418]/10 flex items-center justify-center mb-4">
              <ShoppingBag className="w-8 h-8 text-[#3B2418]/50" />
            </div>
            <h2 className="text-xl font-bold text-[#3B2418]">Your bag is empty</h2>
            <p className="text-xs text-[#3B2418]/70 mt-1 max-w-sm">
              Discover unique craft supplies and artisan stationery in our shop.
            </p>
            <Link
              href="/shop"
              className="mt-5 px-7 py-3 rounded-full bg-[#3B2418] text-[#F2E8DA] font-bold text-xs uppercase tracking-wider hover:bg-[#8EC5FF] hover:text-[#3B2418] transition-colors"
            >
              Browse Shop
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Items List */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              {/* Free Shipping Meter */}
              <div className="bg-[#FAF5EE] rounded-2xl p-4 border border-[#3B2418]/10 text-xs">
                {remainingForFreeShipping === 0 ? (
                  <p className="text-emerald-800 font-bold flex items-center gap-1.5">
                    <span>🎉</span> You unlocked FREE Pan-India Delivery!
                  </p>
                ) : (
                  <div>
                    <p className="font-semibold text-[#3B2418]">
                      Add <span className="font-bold">₹{remainingForFreeShipping}</span> more to get{" "}
                      <span className="font-bold text-emerald-800">FREE Pan-India Delivery</span>!
                    </p>
                    <div className="w-full h-1.5 bg-black/10 rounded-full mt-2 overflow-hidden">
                      <div
                        className="h-full bg-[#8EC5FF] rounded-full transition-all duration-300"
                        style={{
                          width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Cart Rows */}
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#FAF5EE] rounded-3xl p-4 border border-[#3B2418]/10 flex items-center gap-4"
                >
                  <div className="w-20 h-20 rounded-2xl overflow-hidden bg-white border border-[#3B2418]/10 shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#3B2418]/60">
                        {item.category}
                      </span>
                      <h3 className="text-xs sm:text-sm font-bold text-[#3B2418] leading-tight mt-0.5">
                        {item.title}
                      </h3>
                      <p className="text-xs font-black text-[#3B2418] mt-1">₹{item.price}</p>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#3B2418]/10">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-1.5 bg-white rounded-full px-1.5 py-0.5 border border-[#3B2418]/15 shadow-2xs">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full hover:bg-[#3B2418]/5 active:bg-[#3B2418]/10 text-[#3B2418] hover:text-[#8EC5FF] transition-all cursor-pointer touch-manipulation select-none"
                        >
                          <Minus className="w-3.5 h-3.5 pointer-events-none" />
                        </button>
                        <span className="text-xs font-bold px-1.5 min-w-[20px] text-center select-none">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full hover:bg-[#3B2418]/5 active:bg-[#3B2418]/10 text-[#3B2418] hover:text-[#8EC5FF] transition-all cursor-pointer touch-manipulation select-none"
                        >
                          <Plus className="w-3.5 h-3.5 pointer-events-none" />
                        </button>
                      </div>

                      {/* Remove Item Button */}
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label="Remove item"
                        title="Remove item"
                        className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full text-red-700 hover:text-red-900 hover:bg-red-50 active:scale-90 transition-all cursor-pointer touch-manipulation select-none"
                      >
                        <Trash2 className="w-4 h-4 pointer-events-none" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-5 bg-[#FAF5EE] rounded-3xl p-6 border border-[#3B2418]/10 shadow-sm flex flex-col gap-4">
              <h3 className="text-base font-extrabold uppercase tracking-wider text-[#3B2418] pb-3 border-b border-[#3B2418]/10">
                Order Summary
              </h3>

              <div className="flex flex-col gap-2.5 text-xs text-[#3B2418]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold">₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-bold">
                    {subtotal >= freeShippingThreshold ? (
                      <span className="text-emerald-800 font-bold uppercase">Free</span>
                    ) : (
                      "₹99"
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-black pt-3 border-t border-[#3B2418]/10">
                  <span>Estimated Total</span>
                  <span>₹{subtotal + (subtotal >= freeShippingThreshold ? 0 : 99)}</span>
                </div>
              </div>

              <button
                type="button"
                className="w-full py-3.5 px-6 rounded-full bg-[#3B2418] hover:bg-[#8EC5FF] text-[#F2E8DA] hover:text-[#3B2418] font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-sm flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="pt-2 text-center text-[10px] text-[#3B2418]/60 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>100% Secure Checkout &bull; Pan-India Dispatch</span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
