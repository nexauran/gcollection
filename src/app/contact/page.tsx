"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F2E8DA] text-[#3B2418] flex flex-col selection:bg-[#8EC5FF] selection:text-[#3B2418]">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 md:px-8 pt-28 sm:pt-36 pb-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 border border-white/80 ring-1 ring-[#3B2418]/5 shadow-2xs mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8EC5FF]" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.24em] font-extrabold text-[#3B2418]">
              CARE &bull; INQUIRIES &bull; WORKSHOPS
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#3B2418]">
            Get In Touch
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-[#3B2418]/75 font-medium">
            Have questions about an order, custom gift hampers, or bulk art supplies? Our team is here to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Contact Details Card */}
          <div className="md:col-span-5 flex flex-col gap-5">
            <div className="bg-[#FAF5EE] rounded-3xl p-6 border border-[#3B2418]/10 shadow-xs">
              <h3 className="text-base font-extrabold text-[#3B2418] mb-4">Atelier Care</h3>
              
              <div className="flex flex-col gap-4 text-xs text-[#3B2418]/80">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#3B2418] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#3B2418] block">Email Us</span>
                    <a href="mailto:care@gcollection.in" className="hover:underline">care@gcollection.in</a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#3B2418] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#3B2418] block">Phone &amp; WhatsApp</span>
                    <span>+91 98290 12345 (Mon - Sat, 10 AM - 6 PM IST)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#3B2418] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#3B2418] block">Atelier Location</span>
                    <span>G Collection Studio, Jaipur, Rajasthan 302001, India</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/60 rounded-3xl p-6 border border-white/80 shadow-2xs">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#3B2418] mb-1">
                Pan-India Express Dispatch
              </h4>
              <p className="text-[11px] text-[#3B2418]/70 leading-relaxed">
                Orders placed before 2 PM IST are packaged with mindful care and dispatched on the same business day.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-7 bg-[#FAF5EE] rounded-3xl p-6 sm:p-8 border border-[#3B2418]/10 shadow-sm">
            {submitted ? (
              <div className="text-center py-12 flex flex-col items-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mb-3" />
                <h3 className="text-xl font-bold text-[#3B2418]">Message Received</h3>
                <p className="text-xs text-[#3B2418]/70 max-w-sm mt-1">
                  Thank you for reaching out. A member of our atelier care team will reply to your email within 24 business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#3B2418] mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="Jane Doe"
                      required
                      className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#3B2418]/15 focus:border-[#3B2418] focus:outline-none text-xs font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#3B2418] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="jane@example.com"
                      required
                      className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#3B2418]/15 focus:border-[#3B2418] focus:outline-none text-xs font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3B2418] mb-1.5">
                    Subject / Topic
                  </label>
                  <select className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#3B2418]/15 focus:border-[#3B2418] focus:outline-none text-xs font-medium">
                    <option>Order &amp; Delivery Inquiry</option>
                    <option>Custom Gift Boxes &amp; Corporate Hampers</option>
                    <option>Product Information &amp; Recommendations</option>
                    <option>Artisan Partnership &amp; Collaborations</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#3B2418] mb-1.5">
                    Your Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us how we can help..."
                    required
                    className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#3B2418]/15 focus:border-[#3B2418] focus:outline-none text-xs font-medium resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 py-3 px-6 rounded-full bg-[#3B2418] hover:bg-[#8EC5FF] text-[#F2E8DA] hover:text-[#3B2418] font-black text-xs uppercase tracking-wider transition-all duration-200 shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
