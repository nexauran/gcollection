"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import { User, Package, MapPin, Settings, LogIn } from "lucide-react";

export default function AccountPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-[#F2E8DA] text-[#3B2418] flex flex-col selection:bg-[#8EC5FF] selection:text-[#3B2418]">
      <Navbar />

      <main className="flex-1 max-w-md mx-auto w-full px-4 sm:px-6 pt-28 sm:pt-36 pb-16 flex flex-col justify-center">
        <div className="bg-[#FAF5EE] rounded-3xl p-6 sm:p-8 border border-[#3B2418]/10 shadow-sm">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-[#3B2418] mx-auto shadow-2xs mb-3 border border-[#3B2418]/10">
              <User className="w-6 h-6" />
            </div>

            <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#3B2418]">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-xs text-[#3B2418]/70 mt-1">
              {isLogin
                ? "Sign in to track orders and view saved addresses."
                : "Join the G Collection creator circle for exclusive drops."}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3.5">
            {!isLogin && (
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#3B2418] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Jane Doe"
                  className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#3B2418]/15 focus:border-[#3B2418] focus:outline-none text-xs font-medium"
                />
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#3B2418] mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                required
                className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#3B2418]/15 focus:border-[#3B2418] focus:outline-none text-xs font-medium"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#3B2418] mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                required
                className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#3B2418]/15 focus:border-[#3B2418] focus:outline-none text-xs font-medium"
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full py-3 px-6 rounded-full bg-[#3B2418] hover:bg-[#8EC5FF] text-[#F2E8DA] hover:text-[#3B2418] font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>{isLogin ? "Sign In" : "Register"}</span>
            </button>
          </form>

          {/* Switch tab */}
          <div className="mt-5 pt-4 border-t border-[#3B2418]/10 text-center text-xs text-[#3B2418]/70">
            {isLogin ? (
              <span>
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  onClick={() => setIsLogin(false)}
                  className="font-bold underline text-[#3B2418] cursor-pointer"
                >
                  Create one
                </button>
              </span>
            ) : (
              <span>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setIsLogin(true)}
                  className="font-bold underline text-[#3B2418] cursor-pointer"
                >
                  Sign in
                </button>
              </span>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
