"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import { Package, Search, Truck, CheckCircle2, Clock, MapPin } from "lucide-react";

export default function MyOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [phone, setPhone] = useState("");
  const [tracked, setTracked] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderId.trim()) {
      setTracked(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F2E8DA] text-[#3B2418] flex flex-col selection:bg-[#8EC5FF] selection:text-[#3B2418]">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 pt-28 sm:pt-36 pb-16">
        <div className="text-center max-w-xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 border border-white/80 ring-1 ring-[#3B2418]/5 shadow-2xs mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8EC5FF]" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] font-extrabold text-[#3B2418]">
              DELIVERY TRACKER
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#3B2418]">
            Track Your Order
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-[#3B2418]/75 font-medium">
            Enter your 8-digit G Collection Order ID and phone number to view live dispatch status across India.
          </p>
        </div>

        {/* Tracking Input Card */}
        <div className="bg-[#FAF5EE] rounded-3xl p-6 sm:p-8 border border-[#3B2418]/10 shadow-sm max-w-xl mx-auto mb-10">
          <form onSubmit={handleTrack} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3B2418] mb-1.5">
                Order ID
              </label>
              <input
                type="text"
                placeholder="e.g. GC-98214"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-white border border-[#3B2418]/15 focus:border-[#3B2418] focus:outline-none text-sm font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#3B2418] mb-1.5">
                Mobile Number or Email
              </label>
              <input
                type="text"
                placeholder="Registered phone or email"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-white border border-[#3B2418]/15 focus:border-[#3B2418] focus:outline-none text-sm font-medium"
                required
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full py-3.5 px-6 rounded-full bg-[#3B2418] hover:bg-[#8EC5FF] text-[#F2E8DA] hover:text-[#3B2418] font-black text-xs uppercase tracking-wider transition-all duration-200 shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Track Parcel</span>
            </button>
          </form>
        </div>

        {/* Live Tracking Result Preview */}
        {tracked && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#3B2418]/12 shadow-md animate-in fade-in slide-in-from-top-4 duration-300 max-w-xl mx-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#3B2418]/10">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#3B2418]/60">Order Number</span>
                <p className="text-base font-extrabold text-[#3B2418]">{orderId.toUpperCase()}</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                In Transit
              </span>
            </div>

            {/* Stepper */}
            <div className="py-6 flex flex-col gap-5">
              <div className="flex items-start gap-3.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#3B2418]">Order Confirmed &amp; Curated</h4>
                  <p className="text-[11px] text-[#3B2418]/60">Hand-packed at our atelier</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Truck className="w-5 h-5 text-[#8EC5FF] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#3B2418]">Dispatched via BlueDart Express</h4>
                  <p className="text-[11px] text-[#3B2418]/60">Air express transit to your hub</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 opacity-40">
                <Clock className="w-5 h-5 text-[#3B2418] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#3B2418]">Out for Delivery</h4>
                  <p className="text-[11px] text-[#3B2418]/60">Expected tomorrow before 7 PM</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#3B2418]/10 flex items-center justify-between text-xs text-[#3B2418]/70">
              <span>Delivery Hub: Pan-India Express</span>
              <span>Need help? <a href="/contact" className="underline font-bold text-[#3B2418]">Contact Care</a></span>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
