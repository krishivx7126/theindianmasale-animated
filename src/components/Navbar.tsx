"use client";

import { motion, useScroll, useTransform, useMotionTemplate } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "./CartProvider";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isMounted, setIsMounted] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();

  // Subtle fade in for the background based on scroll
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 0.75]);
  const backdropBlur = useTransform(scrollY, [0, 100], [0, 12]);
  
  const backgroundColor = useMotionTemplate`rgba(5, 5, 5, ${bgOpacity})`;
  const backdropFilter = useMotionTemplate`blur(${backdropBlur}px)`;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <motion.nav
      style={{
        backgroundColor,
        backdropFilter,
      }}
      className="fixed top-0 left-0 right-0 z-50 h-16 px-6 md:px-12 flex items-center justify-between border-b border-white/5 transition-all duration-300"
    >
      <div className="flex items-center">
        <Link href="/" className="text-xl font-bold tracking-tight text-white/90 antialiased">
          The Indian Masale
        </Link>
      </div>

      <div className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide text-white/60">
        <Link href="#overview" className="hover:text-white transition-colors">Overview</Link>
        <Link href="#products" className="hover:text-white transition-colors">Products</Link>
        <Link href="#purity" className="hover:text-white transition-colors">Purity</Link>
        <Link href="#health" className="hover:text-white transition-colors">Health</Link>
        <Link href="#shop-products" className="hover:text-white text-brand-saffron transition-colors">Shop</Link>
      </div>

      <div className="flex items-center gap-6">
        <button 
          onClick={() => setIsCartOpen(true)}
          className="relative text-white/80 hover:text-white transition-colors"
        >
          <ShoppingBag className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-2 bg-brand-red text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>

        <Link href="#shop-products" className="relative px-5 py-2 text-sm font-medium text-white group overflow-hidden rounded-full inline-block">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-red to-brand-saffron opacity-80" />
          <div className="absolute inset-[1px] bg-brand-charcoal rounded-full transition-colors group-hover:bg-opacity-0" />
          <span className="relative z-10 transition-colors group-hover:text-white text-white/90">
            Shop Now
          </span>
        </Link>
      </div>
    </motion.nav>
  );
}
