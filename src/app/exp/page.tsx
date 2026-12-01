"use client";

import React, { useState } from "react";
import {
  Heart,
  Star,
  Copy,
  Check,
  RotateCcw,
  Smartphone,
  Monitor,
  Sliders,
  Sparkles,
} from "lucide-react";

const HERO_IMAGES = [
  "/hero/hero-bg-1.jpg",
  "/hero/hero-bg-2.jpg",
  "/hero/hero-bg-3.jpg",
  "/hero/hero-bg-4.jpg",
  "/hero/hero-bg-5.jpg",
  "/hero/hero-bg-6.jpg",
  "/hero/hero-bg-7.jpg",
  "/hero/hero-bg-8.jpg",
  "/hero/hero-bg-9.jpg",
  "/hero/hero-bg-10.jpg",
];

const PRODUCT_PRESETS = [
  {
    name: "Wax Seal Kit",
    category: "GIFT & PACKAGING",
    title: "BOTANICAL BRASS WAX SEAL KIT",
    price: "799",
    mrp: "",
    ctaText: "ADD TO BAG",
    saveText: "Save",
    badgeText: "GIFT READY",
    rating: "4.9",
    image: "/hero/hero-bg-9.jpg",
  },
  {
    name: "Oak Frame",
    category: "FRAMES & DECOR",
    title: "OAK GALLERY FRAME",
    price: "849",
    mrp: "999",
    ctaText: "Add Bag",
    saveText: "Save",
    badgeText: "HANDCRAFTED",
    rating: "4.8",
    image: "/hero/hero-bg-5.jpg",
  },
  {
    name: "Linen Journal",
    category: "STATIONERY",
    title: "LINEN HARDBOUND JOURNAL",
    price: "499",
    mrp: "",
    ctaText: "ADD TO BAG",
    saveText: "Save",
    badgeText: "180 GSM",
    rating: "5.0",
    image: "/hero/hero-bg-3.jpg",
  },
  {
    name: "Brush Set",
    category: "ART & PAINTING",
    title: "MASTER BRISTLE BRUSH SET",
    price: "649",
    mrp: "799",
    ctaText: "SHOP NOW",
    saveText: "Save",
    badgeText: "BESTSELLER",
    rating: "4.9",
    image: "/hero/hero-bg-2.jpg",
  },
];

export default function ExpFullCustomizerPage() {
  // Architecture Mode
  const [cardMode, setCardMode] = useState<
    "hybrid" | "overlay" | "framed" | "split-footer"
  >("hybrid");

  // A. Content & Media
  const [category, setCategory] = useState("GIFT & PACKAGING");
  const [title, setTitle] = useState("BOTANICAL BRASS WAX SEAL KIT");
  const [price, setPrice] = useState("799");
  const [mrp, setMrp] = useState("");
  const [ctaText, setCtaText] = useState("ADD TO BAG");
  const [saveText, setSaveText] = useState("Save");
  const [topTag, setTopTag] = useState("GIFT READY");
  const [rating, setRating] = useState("4.9");
  const [image, setImage] = useState("/hero/hero-bg-9.jpg");

  // B. Surface, Glass & Geometry
  const [cardBgHex, setCardBgHex] = useState("#FBF8F4");
  const [cardBgOpacity, setCardBgOpacity] = useState(85);
  const [cardBlur, setCardBlur] = useState<"none" | "md" | "xl" | "2xl">("xl");
  const [aspect, setAspect] = useState<"3/4" | "4/5" | "1/1" | "4/3" | "16/10">("3/4");
  const [radius, setRadius] = useState(33);
  const [imgRadius, setImgRadius] = useState(20);
  const [padding, setPadding] = useState(20);
  const [hoverZoom, setHoverZoom] = useState(true);
  const [hoverLift, setHoverLift] = useState(true);

  // C. Borders, Shadows & Overlay
  const [borderWidth, setBorderWidth] = useState(1);
  const [borderHex, setBorderHex] = useState("#FFFFFF");
  const [borderOpacity, setBorderOpacity] = useState(100);
  const [shadowLevel, setShadowLevel] = useState<"none" | "sm" | "md" | "lg" | "brutal">("lg");
  const [overlayStyle, setOverlayStyle] = useState<"gradient" | "glassBox" | "both" | "none">("gradient");
  const [overlayHex, setOverlayHex] = useState("#3B2418");
  const [overlayOpacity, setOverlayOpacity] = useState(95);

  // D. Elements & Colors
  const [showPriceBadge, setShowPriceBadge] = useState(true);
  const [priceBadgePos, setPriceBadgePos] = useState<"top-left" | "top-right" | "inline">("top-left");
  const [priceBadgeBg, setPriceBadgeBg] = useState("#3B2418");
  const [priceBadgeText, setPriceBadgeText] = useState("#FFFFFF");
  const [showHeart, setShowHeart] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [showRating, setShowRating] = useState(false);
  const [showTopTag, setShowTopTag] = useState(false);
  const [showCategory, setShowCategory] = useState(true);
  const [showCta, setShowCta] = useState(true);
  const [ctaStyle, setCtaStyle] = useState<"glass" | "brown" | "blue" | "white" | "outline">("glass");
  const [ctaRadius, setCtaRadius] = useState(999);
  const [splitLeftBg, setSplitLeftBg] = useState("#FBF8F4");
  const [splitRightBg, setSplitRightBg] = useState("#3B2418");
  const [splitRightText, setSplitRightText] = useState("#FFFFFF");

  // E. Typography
  const [textAlign, setTextAlign] = useState<"left" | "center">("left");
  const [titleSize, setTitleSize] = useState<"xs" | "sm" | "base" | "lg" | "xl" | "2xl">("xl");
  const [fontWeight, setFontWeight] = useState<"semibold" | "bold" | "extrabold" | "black">("black");
  const [tracking, setTracking] = useState<"tight" | "normal" | "wide" | "wider">("tight");
  const [uppercase, setUppercase] = useState(true);
  const [catColor, setCatColor] = useState("#8EC5FF");
  const [titleColor, setTitleColor] = useState("#FFFFFF");

  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");
  const [copied, setCopied] = useState(false);

  const hexToRgba = (hex: string, alphaPercent: number) => {
    const clean = hex.replace("#", "");
    if (clean.length !== 6) return hex;
    const r = parseInt(clean.substring(0, 2), 16);
    const g = parseInt(clean.substring(2, 4), 16);
    const b = parseInt(clean.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alphaPercent / 100})`;
  };

  const blurClass =
    cardBlur === "none"
      ? ""
      : cardBlur === "md"
      ? "backdrop-blur-md"
      : cardBlur === "xl"
      ? "backdrop-blur-xl"
      : "backdrop-blur-2xl";

  const shadowStyle =
    shadowLevel === "none"
      ? "none"
      : shadowLevel === "sm"
      ? "0 8px 20px rgba(59,36,24,0.10)"
      : shadowLevel === "md"
      ? "0 16px 36px rgba(59,36,24,0.16)"
      : shadowLevel === "lg"
      ? "0 24px 54px rgba(59,36,24,0.24)"
      : "5px 5px 0px #3B2418";

  const titleSizeClass =
    titleSize === "xs"
      ? "text-xs"
      : titleSize === "sm"
      ? "text-sm"
      : titleSize === "base"
      ? "text-base"
      : titleSize === "lg"
      ? "text-lg"
      : titleSize === "xl"
      ? "text-xl"
      : "text-2xl";

  const weightClass =
    fontWeight === "semibold"
      ? "font-semibold"
      : fontWeight === "bold"
      ? "font-bold"
      : fontWeight === "extrabold"
      ? "font-extrabold"
      : "font-black";

  const trackingClass =
    tracking === "tight"
      ? "tracking-tight"
      : tracking === "normal"
      ? "tracking-normal"
      : tracking === "wide"
      ? "tracking-wide"
      : "tracking-wider";

  const ctaClasses =
    ctaStyle === "glass"
      ? "bg-white/25 hover:bg-white/40 backdrop-blur-md border border-white/50 text-white"
      : ctaStyle === "brown"
      ? "bg-[#3B2418] hover:bg-[#8EC5FF] text-white hover:text-[#3B2418]"
      : ctaStyle === "blue"
      ? "bg-[#8EC5FF] hover:bg-[#3B2418] text-[#3B2418] hover:text-white"
      : ctaStyle === "white"
      ? "bg-white hover:bg-[#8EC5FF] text-[#3B2418]"
      : "bg-transparent hover:bg-[#3B2418] border-2 border-[#3B2418] text-[#3B2418] hover:text-white";

  const applySplitPreset = () => {
    setCardMode("split-footer");
    setCategory("FRAMES & DECOR");
    setTitle("OAK GALLERY FRAME");
    setPrice("849");
    setImage("/hero/hero-bg-5.jpg");
    setCardBgHex("#FBF8F4");
    setCardBgOpacity(100);
    setBorderHex("#3B2418");
    setBorderOpacity(12);
    setRadius(24);
    setImgRadius(18);
    setPadding(14);
    setAspect("4/3");
    setTitleColor("#3B2418");
    setCatColor("#3B2418");
    setTitleSize("sm");
    setPriceBadgePos("inline");
    setShowHeart(false);
    setShowCategory(false);
    setShadowLevel("sm");
  };

  const applyOverlayPreset = () => {
    setCardMode("overlay");
    setCategory("GIFT & PACKAGING");
    setTitle("BOTANICAL BRASS WAX SEAL KIT");
    setPrice("799");
    setImage("/hero/hero-bg-9.jpg");
    setAspect("3/4");
    setRadius(33);
    setPadding(20);
    setOverlayStyle("gradient");
    setOverlayHex("#3B2418");
    setOverlayOpacity(95);
    setBorderHex("#FFFFFF");
    setBorderOpacity(100);
    setShadowLevel("lg");
    setPriceBadgePos("top-left");
    setPriceBadgeBg("#3B2418");
    setPriceBadgeText("#FFFFFF");
    setShowHeart(true);
    setShowCategory(true);
    setCtaStyle("glass");
    setTitleSize("xl");
    setTitleColor("#FFFFFF");
    setCatColor("#8EC5FF");
  };

  const handleCopyConfig = () => {
    const config = {
      cardMode,
      aspect,
      radius,
      imgRadius,
      padding,
      cardBgHex,
      cardBgOpacity,
      cardBlur,
      borderWidth,
      borderHex,
      borderOpacity,
      shadowLevel,
      hoverZoom,
      hoverLift,
      overlayStyle,
      overlayHex,
      overlayOpacity,
      showPriceBadge,
      priceBadgePos,
      priceBadgeBg,
      priceBadgeText,
      showHeart,
      showRating,
      showTopTag,
      showCategory,
      showCta,
      ctaStyle,
      ctaRadius,
      textAlign,
      titleSize,
      fontWeight,
      tracking,
      uppercase,
      catColor,
      titleColor,
    };
    navigator.clipboard.writeText(JSON.stringify(config, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderCard = (compact = false) => {
    const pad = compact ? Math.min(12, padding) : padding;

    if (cardMode === "hybrid") {
      return (
        <div
          className={`group relative w-full overflow-hidden flex flex-col transition-all duration-300 ${
            hoverLift ? "hover:-translate-y-1.5" : ""
          }`}
          style={{
            borderRadius: `${radius}px`,
            border: `${borderWidth}px solid ${hexToRgba(borderHex, borderOpacity)}`,
            boxShadow: shadowStyle,
          }}
        >
          {/* Top Full-Bleed Image + Gradient Overlay + Text */}
          <div
            className="relative w-full overflow-hidden"
            style={{ aspectRatio: aspect }}
          >
            <img
              src={image}
              alt={title}
              className={`w-full h-full object-cover transition-transform duration-500 ${
                hoverZoom ? "group-hover:scale-105" : ""
              }`}
            />

            {(overlayStyle === "gradient" || overlayStyle === "both") && (
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: `linear-gradient(to top, ${hexToRgba(
                    overlayHex,
                    overlayOpacity
                  )} 0%, ${hexToRgba(
                    overlayHex,
                    Math.round(overlayOpacity * 0.35)
                  )} 48%, transparent 100%)`,
                }}
              />
            )}

            {/* Top Badges */}
            <div
              className="absolute top-0 inset-x-0 flex items-center justify-between gap-2 z-10"
              style={{ padding: `${pad}px` }}
            >
              <div className="flex items-center gap-1.5">
                {showPriceBadge && priceBadgePos === "top-left" && (
                  <span
                    className="px-3 py-1 rounded-full text-[11px] font-black shadow-sm backdrop-blur-md"
                    style={{ backgroundColor: priceBadgeBg, color: priceBadgeText }}
                  >
                    ₹{price}
                  </span>
                )}
                {showTopTag && (
                  <span className="px-2.5 py-1 rounded-full bg-white/85 backdrop-blur-md text-[#3B2418] text-[9.5px] font-black uppercase">
                    {topTag}
                  </span>
                )}
                {showRating && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/85 backdrop-blur-md text-[#3B2418] text-[10px] font-black">
                    <Star className="w-3 h-3 fill-[#8EC5FF] text-[#8EC5FF]" />
                    {rating}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {showPriceBadge && priceBadgePos === "top-right" && (
                  <span
                    className="px-3 py-1 rounded-full text-[11px] font-black shadow-sm backdrop-blur-md"
                    style={{ backgroundColor: priceBadgeBg, color: priceBadgeText }}
                  >
                    ₹{price}
                  </span>
                )}
                {showHeart && (
                  <button
                    type="button"
                    onClick={() => setIsLiked(!isLiked)}
                    className="w-8 h-8 rounded-full bg-white/85 backdrop-blur-md border border-white flex items-center justify-center text-[#3B2418] cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isLiked ? "fill-[#8EC5FF] text-[#3B2418]" : ""
                      }`}
                    />
                  </button>
                )}
              </div>
            </div>

            {/* Bottom Overlay Text */}
            <div
              className="absolute inset-x-0 bottom-0 z-10"
              style={{ padding: `${pad}px` }}
            >
              <div
                className={
                  overlayStyle === "glassBox" || overlayStyle === "both"
                    ? `${blurClass} border border-white/30 shadow-lg`
                    : ""
                }
                style={{
                  backgroundColor:
                    overlayStyle === "glassBox" || overlayStyle === "both"
                      ? hexToRgba(overlayHex, overlayOpacity)
                      : "transparent",
                  borderRadius:
                    overlayStyle === "glassBox" || overlayStyle === "both"
                      ? `${Math.max(12, radius - 10)}px`
                      : "0px",
                  padding:
                    overlayStyle === "glassBox" || overlayStyle === "both"
                      ? compact
                        ? "10px"
                        : "14px"
                      : "0px",
                  textAlign,
                }}
              >
                {showCategory && (
                  <div
                    className="text-[10px] font-bold tracking-[0.2em] uppercase mb-1"
                    style={{ color: catColor }}
                  >
                    {category}
                  </div>
                )}

                <div className="flex items-baseline justify-between gap-2">
                  <h3
                    className={`${
                      compact ? "text-xs" : titleSizeClass
                    } ${weightClass} ${trackingClass} leading-tight ${
                      uppercase ? "uppercase" : ""
                    } flex-1`}
                    style={{ color: titleColor }}
                  >
                    {title}
                  </h3>
                  {showPriceBadge && priceBadgePos === "inline" && (
                    <span className="text-sm font-black shrink-0" style={{ color: titleColor }}>
                      ₹{price}
                    </span>
                  )}
                </div>

                {mrp && (
                  <div className="mt-1 flex items-center gap-2 text-xs font-bold text-white/80">
                    <span>₹{price}</span>
                    <span className="line-through opacity-60">₹{mrp}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Integrated 50/50 Split Footer (Save | Add Bag) */}
          {showCta && (
            <div className="grid grid-cols-2 border-t border-[#3B2418]/12 text-[11px] sm:text-xs font-extrabold uppercase">
              <button
                type="button"
                onClick={() => setIsLiked(!isLiked)}
                style={{ backgroundColor: splitLeftBg }}
                className="py-3 flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity border-r border-[#3B2418]/12 text-[#3B2418] cursor-pointer"
              >
                <Heart
                  className={`w-3.5 h-3.5 ${
                    isLiked ? "fill-[#8EC5FF] text-[#3B2418]" : ""
                  }`}
                />
                <span>{saveText}</span>
              </button>
              <button
                type="button"
                style={{ backgroundColor: splitRightBg, color: splitRightText }}
                className="py-3 hover:opacity-95 transition-opacity cursor-pointer"
              >
                {ctaText}
              </button>
            </div>
          )}
        </div>
      );
    }

    if (cardMode === "overlay") {
      return (
        <div
          className={`group relative w-full overflow-hidden transition-all duration-300 ${
            hoverLift ? "hover:-translate-y-1.5" : ""
          }`}
          style={{
            aspectRatio: aspect,
            borderRadius: `${radius}px`,
            border: `${borderWidth}px solid ${hexToRgba(borderHex, borderOpacity)}`,
            boxShadow: shadowStyle,
          }}
        >
          <img
            src={image}
            alt={title}
            className={`w-full h-full object-cover transition-transform duration-500 ${
              hoverZoom ? "group-hover:scale-105" : ""
            }`}
          />

          {(overlayStyle === "gradient" || overlayStyle === "both") && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `linear-gradient(to top, ${hexToRgba(
                  overlayHex,
                  overlayOpacity
                )} 0%, ${hexToRgba(
                  overlayHex,
                  Math.round(overlayOpacity * 0.35)
                )} 48%, transparent 100%)`,
              }}
            />
          )}

          {/* Top Badges */}
          <div
            className="absolute top-0 inset-x-0 flex items-center justify-between gap-2 z-10"
            style={{ padding: `${pad}px` }}
          >
            <div className="flex items-center gap-1.5">
              {showPriceBadge && priceBadgePos === "top-left" && (
                <span
                  className="px-3 py-1 rounded-full text-[11px] font-black shadow-sm backdrop-blur-md"
                  style={{ backgroundColor: priceBadgeBg, color: priceBadgeText }}
                >
                  ₹{price}
                </span>
              )}
              {showTopTag && (
                <span className="px-2.5 py-1 rounded-full bg-white/85 backdrop-blur-md text-[#3B2418] text-[9.5px] font-black uppercase">
                  {topTag}
                </span>
              )}
              {showRating && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/85 backdrop-blur-md text-[#3B2418] text-[10px] font-black">
                  <Star className="w-3 h-3 fill-[#8EC5FF] text-[#8EC5FF]" />
                  {rating}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              {showPriceBadge && priceBadgePos === "top-right" && (
                <span
                  className="px-3 py-1 rounded-full text-[11px] font-black shadow-sm backdrop-blur-md"
                  style={{ backgroundColor: priceBadgeBg, color: priceBadgeText }}
                >
                  ₹{price}
                </span>
              )}
              {showHeart && (
                <button
                  type="button"
                  onClick={() => setIsLiked(!isLiked)}
                  className="w-8 h-8 rounded-full bg-white/85 backdrop-blur-md border border-white flex items-center justify-center text-[#3B2418] cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isLiked ? "fill-[#8EC5FF] text-[#3B2418]" : ""
                    }`}
                  />
                </button>
              )}
            </div>
          </div>

          {/* Bottom Content */}
          <div
            className="absolute inset-x-0 bottom-0 z-10"
            style={{ padding: `${pad}px` }}
          >
            <div
              className={
                overlayStyle === "glassBox" || overlayStyle === "both"
                  ? `${blurClass} border border-white/30 shadow-lg`
                  : ""
              }
              style={{
                backgroundColor:
                  overlayStyle === "glassBox" || overlayStyle === "both"
                    ? hexToRgba(overlayHex, overlayOpacity)
                    : "transparent",
                borderRadius:
                  overlayStyle === "glassBox" || overlayStyle === "both"
                    ? `${Math.max(12, radius - 10)}px`
                    : "0px",
                padding:
                  overlayStyle === "glassBox" || overlayStyle === "both"
                    ? compact
                      ? "10px"
                      : "14px"
                    : "0px",
                textAlign,
              }}
            >
              {showCategory && (
                <div
                  className="text-[10px] font-bold tracking-[0.2em] uppercase mb-1"
                  style={{ color: catColor }}
                >
                  {category}
                </div>
              )}

              <div className="flex items-baseline justify-between gap-2">
                <h3
                  className={`${
                    compact ? "text-xs" : titleSizeClass
                  } ${weightClass} ${trackingClass} leading-tight ${
                    uppercase ? "uppercase" : ""
                  } flex-1`}
                  style={{ color: titleColor }}
                >
                  {title}
                </h3>
                {showPriceBadge && priceBadgePos === "inline" && (
                  <span className="text-sm font-black shrink-0" style={{ color: titleColor }}>
                    ₹{price}
                  </span>
                )}
              </div>

              {mrp && (
                <div className="mt-1 flex items-center gap-2 text-xs font-bold text-white/80">
                  <span>₹{price}</span>
                  <span className="line-through opacity-60">₹{mrp}</span>
                </div>
              )}

              {showCta && (
                <button
                  type="button"
                  style={{ borderRadius: `${ctaRadius}px` }}
                  className={`mt-3 w-full ${
                    compact ? "py-2 text-[10px]" : "py-2.5 text-xs"
                  } font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-sm ${ctaClasses}`}
                >
                  {ctaText}
                </button>
              )}
            </div>
          </div>
        </div>
      );
    }

    // FRAMED OR SPLIT-FOOTER MODE (Image 2 Style!)
    return (
      <div
        className={`group w-full overflow-hidden transition-all duration-300 ${blurClass} ${
          hoverLift ? "hover:-translate-y-1.5" : ""
        }`}
        style={{
          backgroundColor: hexToRgba(cardBgHex, cardBgOpacity),
          borderRadius: `${radius}px`,
          border: `${borderWidth}px solid ${hexToRgba(borderHex, borderOpacity)}`,
          boxShadow: shadowStyle,
        }}
      >
        <div style={{ padding: `${pad}px` }}>
          <div
            className="relative w-full overflow-hidden mb-3"
            style={{
              aspectRatio: aspect,
              borderRadius: `${imgRadius}px`,
            }}
          >
            <img
              src={image}
              alt={title}
              className={`w-full h-full object-cover transition-transform duration-500 ${
                hoverZoom ? "group-hover:scale-105" : ""
              }`}
            />
            {showTopTag && (
              <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/90 text-[#3B2418] text-[10px] font-black uppercase">
                {topTag}
              </span>
            )}
            {showPriceBadge && priceBadgePos !== "inline" && (
              <span
                className={`absolute top-2.5 ${
                  priceBadgePos === "top-left" ? "left-2.5" : "right-2.5"
                } px-2.5 py-0.5 rounded-full text-[10px] font-black shadow-sm`}
                style={{ backgroundColor: priceBadgeBg, color: priceBadgeText }}
              >
                ₹{price}
              </span>
            )}
            {showHeart && (
              <button
                type="button"
                onClick={() => setIsLiked(!isLiked)}
                className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/85 flex items-center justify-center text-[#3B2418] cursor-pointer"
              >
                <Heart
                  className={`w-3.5 h-3.5 ${
                    isLiked ? "fill-[#8EC5FF] text-[#3B2418]" : ""
                  }`}
                />
              </button>
            )}
          </div>

          <div style={{ textAlign }}>
            {showCategory && (
              <div
                className="text-[10px] font-bold tracking-[0.18em] uppercase mb-0.5"
                style={{ color: catColor }}
              >
                {category}
              </div>
            )}

            <div className="flex items-baseline justify-between gap-2">
              <h3
                className={`${
                  compact ? "text-xs" : titleSizeClass
                } ${weightClass} ${trackingClass} leading-snug ${
                  uppercase ? "uppercase" : ""
                } flex-1`}
                style={{ color: titleColor }}
              >
                {title}
              </h3>

              {(priceBadgePos === "inline" || cardMode === "split-footer") &&
                showPriceBadge && (
                  <span
                    className="text-sm font-black shrink-0"
                    style={{ color: titleColor }}
                  >
                    ₹{price}
                  </span>
                )}
            </div>

            {mrp && (
              <div className="mt-1 flex items-center gap-2 text-xs font-bold opacity-70">
                <span>₹{price}</span>
                <span className="line-through">₹{mrp}</span>
              </div>
            )}

            {cardMode === "framed" && showCta && (
              <button
                type="button"
                style={{ borderRadius: `${ctaRadius}px` }}
                className={`mt-3 w-full py-2.5 text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${ctaClasses}`}
              >
                {ctaText}
              </button>
            )}
          </div>
        </div>

        {cardMode === "split-footer" && (
          <div className="grid grid-cols-2 border-t border-[#3B2418]/12 text-[11px] font-extrabold uppercase">
            <button
              type="button"
              onClick={() => setIsLiked(!isLiked)}
              className="py-2.5 flex items-center justify-center gap-1.5 hover:bg-white/70 transition-colors border-r border-[#3B2418]/12 text-[#3B2418] cursor-pointer"
            >
              <Heart
                className={`w-3.5 h-3.5 ${
                  isLiked ? "fill-[#8EC5FF] text-[#3B2418]" : ""
                }`}
              />
              <span>{saveText}</span>
            </button>
            <button
              type="button"
              className="py-2.5 bg-[#3B2418] hover:bg-[#8EC5FF] text-white hover:text-[#3B2418] transition-colors cursor-pointer"
            >
              {ctaText}
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full bg-[#EFE4D4] text-[#3B2418] p-4 sm:p-6 md:p-8 selection:bg-[#8EC5FF] selection:text-[#3B2418]">
      {/* Studio Top Bar */}
      <div className="max-w-7xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white/65 backdrop-blur-2xl border border-white p-4 sm:px-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#3B2418] text-[#8EC5FF] flex items-center justify-center">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base sm:text-xl font-black uppercase tracking-tight">
              A–Z Card Customizer Studio
            </h1>
            <p className="text-[11px] font-semibold text-[#3B2418]/65">
              Customize every single property — layout, glass, colors, fonts &amp; buttons
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={applyOverlayPreset}
            className="px-3.5 py-2 rounded-full bg-white border border-[#3B2418]/15 text-[11px] font-bold uppercase cursor-pointer hover:bg-[#F2E8DA]"
          >
            Preset: Overlay
          </button>
          <button
            type="button"
            onClick={applySplitPreset}
            className="px-3.5 py-2 rounded-full bg-white border border-[#3B2418]/15 text-[11px] font-bold uppercase cursor-pointer hover:bg-[#F2E8DA]"
          >
            Preset: Split Footer
          </button>
          <button
            type="button"
            onClick={applyOverlayPreset}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-white border border-[#3B2418]/15 text-[11px] font-bold uppercase cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
          <button
            type="button"
            onClick={handleCopyConfig}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#3B2418] hover:bg-[#8EC5FF] text-white hover:text-[#3B2418] text-xs font-bold uppercase transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" /> Copied!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" /> Copy Settings
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Split: Preview | Full A-Z Controls */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT PREVIEW */}
        <div className="lg:col-span-5 lg:sticky lg:top-6 rounded-3xl bg-white/50 backdrop-blur-2xl border border-white p-5 sm:p-6 shadow-md">
          <div className="flex items-center justify-between mb-5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#3B2418]/70">
              <Sparkles className="w-3.5 h-3.5 text-[#8EC5FF]" /> Live Preview
            </span>
            <div className="inline-flex p-1 rounded-full bg-white border border-[#3B2418]/10">
              <button
                type="button"
                onClick={() => setPreviewMode("desktop")}
                className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase inline-flex items-center gap-1 cursor-pointer ${
                  previewMode === "desktop"
                    ? "bg-[#3B2418] text-white"
                    : "text-[#3B2418]/70"
                }`}
              >
                <Monitor className="w-3 h-3" /> Single
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode("mobile")}
                className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase inline-flex items-center gap-1 cursor-pointer ${
                  previewMode === "mobile"
                    ? "bg-[#3B2418] text-white"
                    : "text-[#3B2418]/70"
                }`}
              >
                <Smartphone className="w-3 h-3" /> 2-Col Mobile
              </button>
            </div>
          </div>

          {previewMode === "desktop" ? (
            <div className="max-w-[330px] mx-auto">{renderCard(false)}</div>
          ) : (
            <div className="max-w-[360px] mx-auto grid grid-cols-2 gap-3 bg-[#F2E8DA] p-3 rounded-3xl border border-[#3B2418]/10">
              {renderCard(true)}
              {renderCard(true)}
            </div>
          )}

          {/* Architecture Mode Switcher */}
          <div className="mt-6 pt-4 border-t border-[#3B2418]/10">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-[#3B2418]/60 mb-2">
              Card Architecture
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {(
                [
                  { id: "hybrid", label: "Hybrid" },
                  { id: "overlay", label: "Overlay" },
                  { id: "framed", label: "Framed" },
                  { id: "split-footer", label: "Split" },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setCardMode(m.id)}
                  className={`py-2 rounded-xl text-[11px] font-bold uppercase cursor-pointer ${
                    cardMode === m.id
                      ? "bg-[#3B2418] text-white"
                      : "bg-white border border-[#3B2418]/15"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Product Presets */}
          <div className="mt-4">
            <span className="block text-[10px] font-bold uppercase tracking-widest text-[#3B2418]/60 mb-2">
              Sample Products
            </span>
            <div className="flex flex-wrap gap-1.5">
              {PRODUCT_PRESETS.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => {
                    setCategory(p.category);
                    setTitle(p.title);
                    setPrice(p.price);
                    setMrp(p.mrp);
                    setCtaText(p.ctaText);
                    setSaveText(p.saveText);
                    setTopTag(p.badgeText);
                    setRating(p.rating);
                    setImage(p.image);
                  }}
                  className="px-3 py-1.5 rounded-full bg-white hover:bg-[#3B2418] hover:text-white text-[10px] font-bold uppercase transition-colors cursor-pointer"
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT A-Z CONTROLS */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          {/* A. CONTENT & IMAGE */}
          <div className="rounded-3xl bg-white/70 backdrop-blur-xl border border-white p-5 shadow-sm">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-4">
              A. Content &amp; Image
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">
                  Category
                </label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#3B2418]/15 text-xs font-semibold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">
                  Product Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#3B2418]/15 text-xs font-semibold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">
                  Price (₹)
                </label>
                <input
                  type="text"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#3B2418]/15 text-xs font-semibold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">
                  MRP Strike-through
                </label>
                <input
                  type="text"
                  value={mrp}
                  placeholder="Optional"
                  onChange={(e) => setMrp(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#3B2418]/15 text-xs font-semibold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">
                  Primary Button Text
                </label>
                <input
                  type="text"
                  value={ctaText}
                  onChange={(e) => setCtaText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#3B2418]/15 text-xs font-semibold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">
                  Top Tag / Save Text
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={topTag}
                    onChange={(e) => setTopTag(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#3B2418]/15 text-xs font-semibold"
                  />
                  <input
                    type="text"
                    value={saveText}
                    onChange={(e) => setSaveText(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#3B2418]/15 text-xs font-semibold"
                  />
                </div>
              </div>
            </div>

            <label className="block text-[10px] font-bold uppercase mb-1.5">
              Choose Image
            </label>
            <div className="flex flex-wrap gap-2">
              {HERO_IMAGES.map((img) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setImage(img)}
                  className={`w-11 h-11 rounded-xl overflow-hidden border-2 cursor-pointer ${
                    image === img ? "border-[#8EC5FF] scale-105" : "border-white"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* B. SURFACE, GLASS & GEOMETRY */}
          <div className="rounded-3xl bg-white/70 backdrop-blur-xl border border-white p-5 shadow-sm">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-4">
              B. Surface, Glass &amp; Geometry
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1.5">
                  Aspect Ratio
                </label>
                <div className="flex gap-1">
                  {(["3/4", "4/5", "1/1", "4/3", "16/10"] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setAspect(r)}
                      className={`flex-1 py-1.5 rounded-xl text-[10px] font-bold cursor-pointer ${
                        aspect === r
                          ? "bg-[#3B2418] text-white"
                          : "bg-white border border-[#3B2418]/15"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase mb-1.5">
                  Card Background &amp; Opacity ({cardBgOpacity}%)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={cardBgHex}
                    onChange={(e) => setCardBgHex(e.target.value)}
                    className="w-8 h-8 rounded-lg cursor-pointer border-0"
                  />
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={cardBgOpacity}
                    onChange={(e) => setCardBgOpacity(Number(e.target.value))}
                    className="flex-1 accent-[#3B2418]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">
                  Card Corner Radius: {radius}px
                </label>
                <input
                  type="range"
                  min={0}
                  max={44}
                  value={radius}
                  onChange={(e) => setRadius(Number(e.target.value))}
                  className="w-full accent-[#3B2418]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">
                  Image Corner Radius: {imgRadius}px
                </label>
                <input
                  type="range"
                  min={0}
                  max={36}
                  value={imgRadius}
                  onChange={(e) => setImgRadius(Number(e.target.value))}
                  className="w-full accent-[#3B2418]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">
                  Inner Padding: {padding}px
                </label>
                <input
                  type="range"
                  min={0}
                  max={32}
                  value={padding}
                  onChange={(e) => setPadding(Number(e.target.value))}
                  className="w-full accent-[#3B2418]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase mb-1.5">
                  Hover Effects
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setHoverZoom(!hoverZoom)}
                    className={`flex-1 py-1.5 rounded-xl text-[10px] font-bold uppercase cursor-pointer ${
                      hoverZoom ? "bg-[#8EC5FF]" : "bg-white border"
                    }`}
                  >
                    Zoom: {hoverZoom ? "ON" : "OFF"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setHoverLift(!hoverLift)}
                    className={`flex-1 py-1.5 rounded-xl text-[10px] font-bold uppercase cursor-pointer ${
                      hoverLift ? "bg-[#8EC5FF]" : "bg-white border"
                    }`}
                  >
                    Lift: {hoverLift ? "ON" : "OFF"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* C. BORDERS, SHADOWS & OVERLAY */}
          <div className="rounded-3xl bg-white/70 backdrop-blur-xl border border-white p-5 shadow-sm">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-4">
              C. Borders, Shadows &amp; Overlay
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">
                  Border Width ({borderWidth}px) &amp; Color
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={borderHex}
                    onChange={(e) => setBorderHex(e.target.value)}
                    className="w-8 h-8 rounded-lg cursor-pointer"
                  />
                  <input
                    type="range"
                    min={0}
                    max={4}
                    value={borderWidth}
                    onChange={(e) => setBorderWidth(Number(e.target.value))}
                    className="flex-1 accent-[#3B2418]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">
                  Border Opacity: {borderOpacity}%
                </label>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={borderOpacity}
                  onChange={(e) => setBorderOpacity(Number(e.target.value))}
                  className="w-full accent-[#3B2418]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase mb-1.5">
                  Shadow Style
                </label>
                <div className="flex gap-1">
                  {(["none", "sm", "md", "lg", "brutal"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setShadowLevel(s)}
                      className={`flex-1 py-1.5 rounded-xl text-[10px] font-bold uppercase cursor-pointer ${
                        shadowLevel === s
                          ? "bg-[#3B2418] text-white"
                          : "bg-white border border-[#3B2418]/15"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase mb-1.5">
                  Glass Blur
                </label>
                <div className="flex gap-1">
                  {(["none", "md", "xl", "2xl"] as const).map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setCardBlur(b)}
                      className={`flex-1 py-1.5 rounded-xl text-[10px] font-bold uppercase cursor-pointer ${
                        cardBlur === b
                          ? "bg-[#3B2418] text-white"
                          : "bg-white border border-[#3B2418]/15"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase mb-1.5">
                  Overlay Mode
                </label>
                <div className="flex gap-1">
                  {(["gradient", "glassBox", "both", "none"] as const).map(
                    (m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setOverlayStyle(m)}
                        className={`flex-1 py-1.5 rounded-xl text-[10px] font-bold uppercase cursor-pointer ${
                          overlayStyle === m
                            ? "bg-[#3B2418] text-white"
                            : "bg-white border border-[#3B2418]/15"
                        }`}
                      >
                        {m}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">
                  Overlay Tint &amp; Opacity ({overlayOpacity}%)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={overlayHex}
                    onChange={(e) => setOverlayHex(e.target.value)}
                    className="w-8 h-8 rounded-lg cursor-pointer"
                  />
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={overlayOpacity}
                    onChange={(e) => setOverlayOpacity(Number(e.target.value))}
                    className="flex-1 accent-[#3B2418]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* D & E. ELEMENTS, COLORS & TYPOGRAPHY */}
          <div className="rounded-3xl bg-white/70 backdrop-blur-xl border border-white p-5 shadow-sm">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-4">
              D &amp; E. Elements, Colors &amp; Typography
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
              {[
                { label: "Price", val: showPriceBadge, set: setShowPriceBadge },
                { label: "Heart", val: showHeart, set: setShowHeart },
                { label: "Rating", val: showRating, set: setShowRating },
                { label: "Top Tag", val: showTopTag, set: setShowTopTag },
                { label: "Category", val: showCategory, set: setShowCategory },
                { label: "CTA", val: showCta, set: setShowCta },
                { label: "Uppercase", val: uppercase, set: setUppercase },
              ].map((t) => (
                <button
                  key={t.label}
                  type="button"
                  onClick={() => t.set(!t.val)}
                  className={`px-3 py-2 rounded-xl text-[10px] font-bold uppercase cursor-pointer ${
                    t.val
                      ? "bg-[#3B2418] text-white"
                      : "bg-white border border-[#3B2418]/15"
                  }`}
                >
                  {t.label}: {t.val ? "ON" : "OFF"}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1.5">
                  Price Position
                </label>
                <div className="flex gap-1">
                  {(["top-left", "top-right", "inline"] as const).map((pos) => (
                    <button
                      key={pos}
                      type="button"
                      onClick={() => setPriceBadgePos(pos)}
                      className={`flex-1 py-1.5 rounded-xl text-[10px] font-bold uppercase cursor-pointer ${
                        priceBadgePos === pos
                          ? "bg-[#3B2418] text-white"
                          : "bg-white border border-[#3B2418]/15"
                      }`}
                    >
                      {pos}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase mb-1.5">
                  Colors (Price BG / Price Text / Cat / Title / Split L / Split R)
                </label>
                <div className="flex flex-wrap items-center gap-2.5">
                  <input
                    type="color"
                    value={priceBadgeBg}
                    onChange={(e) => setPriceBadgeBg(e.target.value)}
                    title="Price Badge BG"
                    className="w-8 h-8 rounded-lg cursor-pointer"
                  />
                  <input
                    type="color"
                    value={priceBadgeText}
                    onChange={(e) => setPriceBadgeText(e.target.value)}
                    title="Price Badge Text"
                    className="w-8 h-8 rounded-lg cursor-pointer"
                  />
                  <input
                    type="color"
                    value={catColor}
                    onChange={(e) => setCatColor(e.target.value)}
                    title="Category Text Color"
                    className="w-8 h-8 rounded-lg cursor-pointer"
                  />
                  <input
                    type="color"
                    value={titleColor}
                    onChange={(e) => setTitleColor(e.target.value)}
                    title="Title Text Color"
                    className="w-8 h-8 rounded-lg cursor-pointer"
                  />
                  <input
                    type="color"
                    value={splitLeftBg}
                    onChange={(e) => setSplitLeftBg(e.target.value)}
                    title="Split Footer Left BG"
                    className="w-8 h-8 rounded-lg cursor-pointer"
                  />
                  <input
                    type="color"
                    value={splitRightBg}
                    onChange={(e) => setSplitRightBg(e.target.value)}
                    title="Split Footer Right BG"
                    className="w-8 h-8 rounded-lg cursor-pointer"
                  />
                  <input
                    type="color"
                    value={splitRightText}
                    onChange={(e) => setSplitRightText(e.target.value)}
                    title="Split Footer Right Text"
                    className="w-8 h-8 rounded-lg cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase mb-1.5">
                  CTA Button Style
                </label>
                <div className="flex gap-1">
                  {(["glass", "brown", "blue", "white", "outline"] as const).map(
                    (st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setCtaStyle(st)}
                        className={`flex-1 py-1.5 rounded-xl text-[10px] font-bold uppercase cursor-pointer ${
                          ctaStyle === st
                            ? "bg-[#3B2418] text-white"
                            : "bg-white border border-[#3B2418]/15"
                        }`}
                      >
                        {st}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">
                  CTA Radius: {ctaRadius}px
                </label>
                <input
                  type="range"
                  min={4}
                  max={40}
                  value={ctaRadius}
                  onChange={(e) => setCtaRadius(Number(e.target.value))}
                  className="w-full accent-[#3B2418]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase mb-1.5">
                  Title Size
                </label>
                <div className="flex gap-1">
                  {(["xs", "sm", "base", "lg", "xl", "2xl"] as const).map(
                    (sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setTitleSize(sz)}
                        className={`flex-1 py-1.5 rounded-xl text-[10px] font-bold uppercase cursor-pointer ${
                          titleSize === sz
                            ? "bg-[#3B2418] text-white"
                            : "bg-white border border-[#3B2418]/15"
                        }`}
                      >
                        {sz}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase mb-1.5">
                  Font Weight &amp; Align
                </label>
                <div className="flex gap-1">
                  {(["semibold", "bold", "extrabold", "black"] as const).map(
                    (w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setFontWeight(w)}
                        className={`flex-1 py-1.5 rounded-xl text-[9px] font-bold uppercase cursor-pointer ${
                          fontWeight === w
                            ? "bg-[#3B2418] text-white"
                            : "bg-white border border-[#3B2418]/15"
                        }`}
                      >
                        {w.slice(0, 5)}
                      </button>
                    )
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      setTextAlign(textAlign === "left" ? "center" : "left")
                    }
                    className="px-3 py-1.5 rounded-xl bg-[#8EC5FF] text-[10px] font-bold uppercase cursor-pointer"
                  >
                    {textAlign}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase mb-1.5">
                  Letter Spacing
                </label>
                <div className="flex gap-1">
                  {(["tight", "normal", "wide", "wider"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTracking(t)}
                      className={`flex-1 py-1.5 rounded-xl text-[10px] font-bold uppercase cursor-pointer ${
                        tracking === t
                          ? "bg-[#3B2418] text-white"
                          : "bg-white border border-[#3B2418]/15"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
