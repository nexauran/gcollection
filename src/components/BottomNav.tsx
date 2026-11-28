"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  ShoppingBag,
  Package,
  Heart,
  User,
} from "lucide-react";

export default function BottomNav() {
  const pathname = usePathname();

  // Exclude /exp so the experimental simulator page keeps its own sandbox controls
  if (pathname === "/exp") {
    return null;
  }

  const nav1Tabs = [
    { id: "home", label: "Home", href: "/", icon: Home },
    { id: "shop", label: "Shop", href: "/shop", icon: ShoppingBag },
    { id: "orders", label: "Orders", href: "/my-order", icon: Package },
    { id: "saved", label: "Saved", href: "/wishlist", icon: Heart },
    { id: "account", label: "Account", href: "/account", icon: User },
  ];

  const getActiveTabFromPath = (path: string | null) => {
    if (!path || path === "/") return "home";
    if (path.startsWith("/shop")) return "shop";
    if (path.startsWith("/my-order")) return "orders";
    if (path.startsWith("/wishlist")) return "saved";
    if (path.startsWith("/account")) return "account";
    return "";
  };

  const [activeTab, setActiveTab] = useState(() => getActiveTabFromPath(pathname));

  useEffect(() => {
    setActiveTab(getActiveTabFromPath(pathname));
  }, [pathname]);

  const nav1ActiveIndex = nav1Tabs.findIndex((t) => t.id === activeTab);

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 p-4 pointer-events-none flex justify-center animate-in slide-in-from-bottom duration-300">
      <div className="pointer-events-auto w-full max-w-md relative group">
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#8EC5FF]/30 via-white/40 to-[#C88A4B]/25 blur-xl -z-10" />

        <nav className="relative w-full rounded-full bg-white/60 backdrop-blur-3xl border border-white/80 shadow-[0_20px_50px_rgba(59,36,24,0.18),inset_0_1px_2px_rgba(255,255,255,0.95)] ring-1 ring-[#3B2418]/8 p-1.5 flex items-center justify-between overflow-hidden">
          {nav1ActiveIndex >= 0 && (
            <div
              className="absolute top-1.5 bottom-1.5 rounded-full bg-[#3B2418] shadow-[0_4px_16px_rgba(59,36,24,0.25)] transition-all duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] z-0"
              style={{
                width: `calc((100% - 12px) / ${nav1Tabs.length})`,
                left: `calc(6px + ${nav1ActiveIndex} * ((100% - 12px) / ${nav1Tabs.length}))`,
              }}
            />
          )}

          {nav1Tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                onClick={() => setActiveTab(tab.id)}
                className="relative z-10 flex-1 flex flex-col items-center justify-center py-2 rounded-full transition-all duration-300 cursor-pointer select-none"
              >
                <Icon
                  className={`w-4 h-4 transition-all duration-300 ${
                    isActive
                      ? "text-[#FAF5EE] scale-110 drop-shadow-xs"
                      : "text-[#3B2418]/65 hover:text-[#3B2418]"
                  }`}
                />
                <span
                  className={`text-[9px] font-bold mt-0.5 tracking-tight transition-colors duration-300 ${
                    isActive ? "text-[#FAF5EE]" : "text-[#3B2418]/65"
                  }`}
                >
                  {tab.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
