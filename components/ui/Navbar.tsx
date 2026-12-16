"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useAppStore } from "@/lib/store";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Pickles and Podis" },
  { href: "/story", label: "Our Story" },
  { href: "/gifts", label: "Gift Boxes" },
  { href: "/recipes", label: "Recipes" },
];

export function Navbar() {
  const { cart, setCartOpen } = useAppStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
        scrolled
          ? "bg-[#FDF8EE]/95 shadow-sm py-2.5 border-b border-[#D49B27]/30"
          : "bg-[#FDF8EE]/90 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B3261E] rounded-lg"
        >
          <span className="w-9 h-9 rounded-full bg-[#B3261E] text-[#FDF8EE] flex items-center justify-center text-base font-serif font-bold border-2 border-[#F2A900] group-hover:scale-105 transition-transform">
            A
          </span>
          <div className="leading-tight">
            <span className="block text-lg sm:text-xl font-serif font-bold text-[#B3261E]">
              Amma Avakaya
            </span>
            <span className="hidden sm:block text-[10px] text-[#5E3A24] tracking-widest uppercase">
              Est. 1978 • Andhra &amp; Telangana
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#3B2314] hover:text-[#B3261E] transition-colors relative py-1"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <button
            id="navbar-cart-btn"
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Open Cart"
            className="relative flex items-center gap-2 px-4 py-2 rounded-full bg-[#B3261E] hover:bg-[#8A1B14] text-[#FDF8EE] text-sm font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            {totalItems > 0 && (
              <motion.span
                key={totalItems}
                initial={{ scale: 1.35 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                className="ml-0.5 px-1.5 py-0.5 text-[11px] font-bold rounded-full bg-[#F2A900] text-[#3B2314]"
              >
                {totalItems}
              </motion.span>
            )}
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg text-[#3B2314] hover:bg-[#F4E9D5]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#FDF8EE] border-t border-[#D49B27]/30 px-6 py-4"
          >
            <nav className="flex flex-col gap-3" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-base font-semibold text-[#3B2314] hover:text-[#B3261E] border-b border-[#F4E9D5]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
