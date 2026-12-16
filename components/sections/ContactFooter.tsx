"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, MapPin, MessageCircle, Send } from "lucide-react";
import { MugguBorder } from "@/components/ui/MugguBorder";

export function ContactFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#3B2314] text-[#FDF8EE] mt-auto">
      <MugguBorder color="#F2A900" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-[#B3261E] flex items-center justify-center text-base font-serif font-bold border-2 border-[#F2A900]">
              A
            </span>
            <span className="text-2xl font-serif font-bold text-[#F2A900]">
              Amma Avakaya
            </span>
          </div>
          <p className="mt-3 text-xs sm:text-sm text-[#FDF8EE]/80 leading-relaxed">
            Grandmother&apos;s Kitchen • Authentic Andhra &amp; Telangana Pickles, Podis &amp; Traditional Sweets.
          </p>
          <p className="mt-4 text-xs text-[#F2A900]/90 font-semibold">
            FSSAI Lic. No: 13624011000892 (Placeholder)
          </p>
        </div>

        <div>
          <h3 className="font-bold text-base text-[#F2A900] mb-4">
            Explore
          </h3>
          <ul className="space-y-2.5 text-sm text-[#FDF8EE]/85">
            <li>
              <Link href="/products" className="hover:text-[#F2A900] transition-colors">
                Pickles and Podis
              </Link>
            </li>
            <li>
              <Link href="/story" className="hover:text-[#F2A900] transition-colors">
                Our Story
              </Link>
            </li>
            <li>
              <Link href="/gifts" className="hover:text-[#F2A900] transition-colors">
                Gift Boxes
              </Link>
            </li>
            <li>
              <Link href="/recipes" className="hover:text-[#F2A900] transition-colors">
                Recipes
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-base text-[#F2A900] mb-4">
            Contact Us
          </h3>
          <ul className="space-y-3 text-sm text-[#FDF8EE]/85">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#F2A900] shrink-0 mt-0.5" />
              <span>Banjara Hills &amp; Rajahmundry Godavari Kitchen, AP &amp; TS</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#F2A900] shrink-0" />
              <a href="tel:+919876543210" className="hover:text-[#F2A900]">
                +91 98765 43210
              </a>
            </li>
            <li className="flex items-center gap-3 pt-1">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-2 rounded-full bg-[#2E5A27] hover:bg-[#3A7231] text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2 rounded-full bg-[#B3261E] hover:bg-[#D93829] text-white transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-base text-[#F2A900] mb-3">
            Join Amma&apos;s Kitchen Club
          </h3>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email for seasonal drops"
              className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#26140B] border border-[#D49B27]/40 text-xs text-[#FDF8EE] placeholder:text-[#FDF8EE]/50 focus:outline-none focus:ring-2 focus:ring-[#F2A900]"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="px-3.5 py-2.5 rounded-xl bg-[#F2A900] hover:bg-[#D49B27] text-[#3B2314] font-bold text-xs flex items-center gap-1 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
          {subscribed && (
            <p className="mt-2 text-xs text-[#F2A900] font-semibold">
              Subscribed! Welcome to Amma&apos;s Kitchen.
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-[#D49B27]/20 py-5 px-4 text-center text-xs text-[#FDF8EE]/70">
        © 2026 Amma Avakaya. All rights reserved.
      </div>
    </footer>
  );
}
