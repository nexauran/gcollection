import type { Metadata } from "next";
import BottomNav from "@/components/BottomNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "G Collection | Discover More. Create More.",
  description:
    "G Collection is an online shopping destination bringing together creative products, art & craft supplies, DIY essentials, stationery, gifts and lifestyle finds across India.",
  keywords: [
    "G Collection",
    "Art and craft supplies",
    "DIY essentials",
    "Stationery online",
    "Gifts and accessories",
    "Lifestyle products",
    "Online shopping India",
  ],
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body
        className="min-h-full flex flex-col bg-[#F2E8DA] dark:bg-[#180E09] text-[#3B2418] dark:text-[#FAF5EE] transition-colors duration-350 font-sans selection:bg-[#8EC5FF] selection:text-[#3B2418]"
        suppressHydrationWarning
      >
        {children}
        <BottomNav />
      </body>
    </html>
  );
}
