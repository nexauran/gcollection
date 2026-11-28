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
    <aside
      aria-label="Mobile Bottom Navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 p-3 sm:p-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pointer-events-none flex justify-center"
    >
      <div className="pointer-events-auto w-full max-w-sm sm:max-w-md relative group">
        {/* Soft Ambient Luminous Glass Halo */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#8EC5FF]/30 via-white/40 to-[#C88A4B]/25 blur-xl -z-10" />

        <nav className="relative w-full rounded-full bg-white/70 dark:bg-[#20140D]/85 backdrop-blur-3xl border border-white/80 dark:border-white/10 shadow-[0_20px_50px_rgba(59,36,24,0.18)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] ring-1 ring-[#3B2418]/8 dark:ring-white/10 p-1.5 flex items-center justify-between overflow-hidden">
          {/* Jiggly Liquid Sliding Active Capsule Pill */}
          {nav1ActiveIndex >= 0 && (
            <div
              className="absolute top-1.5 bottom-1.5 rounded-full shadow-[0_4px_16px_rgba(59,36,24,0.25)] transition-all duration-450 ease-[cubic-bezier(0.34,1.65,0.64,1)] z-0"
              style={{
                width: `calc((100% - 12px) / ${nav1Tabs.length})`,
                left: `calc(6px + ${nav1ActiveIndex} * ((100% - 12px) / ${nav1Tabs.length}))`,
              }}
            >
              {/* Inner Jelly Squash & Stretch Core triggered on active tab change */}
              <div
                key={activeTab}
                className="w-full h-full rounded-full bg-[#3B2418] dark:bg-[#8EC5FF] border-t border-white/20 animate-jelly shadow-inner"
              />
            </div>
          )}

          {nav1Tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                onClick={() => setActiveTab(tab.id)}
                className="relative z-10 flex-1 flex flex-col items-center justify-center py-2 rounded-full cursor-pointer select-none touch-manipulation group"
              >
                <div className={isActive ? "animate-icon-jiggle" : "transition-transform duration-200 group-hover:-translate-y-0.5"}>
                  <Icon
                    className={`w-4 h-4 transition-colors duration-200 ${
                      isActive
                        ? "text-[#FAF5EE] dark:text-[#180E09]"
                        : "text-[#3B2418]/65 dark:text-[#FAF5EE]/70 hover:text-[#3B2418] dark:hover:text-[#FAF5EE]"
                    }`}
                  />
                </div>
                <span
                  className={`text-[9px] font-bold mt-0.5 tracking-tight transition-colors duration-200 select-none ${
                    isActive ? "text-[#FAF5EE] dark:text-[#180E09]" : "text-[#3B2418]/65 dark:text-[#FAF5EE]/70"
                  }`}
                >
                  {tab.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
