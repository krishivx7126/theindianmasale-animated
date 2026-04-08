"use client";

import { motion } from "framer-motion";
import CanvasSequence from "@/components/CanvasSequence";
import Navbar from "@/components/Navbar";
import { products } from "@/lib/products";
import ProductScrollSection from "@/components/ProductScrollSection";
import Link from "next/link";
import { useRef } from "react";

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  return (
    <main className="relative min-h-screen bg-brand-charcoal">
      <Navbar />
      
      {/* 
        The scrollable container holding all hero sections.
        The initial canvas is sticky in the background, while these sections scroll over it.
      */}
      <div ref={heroRef} className="relative z-10 w-full">
        
        {/* INITIAL CANVAS SCROLL (0-100% of its container timeline) */}
        <div className="sticky top-0 h-screen w-full -z-10 overflow-hidden bg-[#050505]">
          <CanvasSequence sectionRef={heroRef} />
        </div>

        {/* Content stacked over the sticky background */}
        <div className="relative z-10 mt-[-100vh]">
          {/* HERO (0–15%) */}
          <section
            id="overview"
            className="h-[120vh] flex flex-col items-center justify-center text-center px-6"
          >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ amount: 0.5, margin: "-100px" }}
            className="max-w-4xl pt-20"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 pb-2 bg-gradient-to-br from-white to-brand-yellow/80 bg-clip-text text-transparent drop-shadow-2xl">
              The Indian Masale
            </h1>
            <p className="text-2xl md:text-3xl font-medium text-white/90 mb-4 tracking-tight drop-shadow-lg">
              Let&apos;s Make India Healthy Again.
            </p>
            <p className="text-lg md:text-xl text-white/60 font-light drop-shadow">
              Residue-free spices and pulses, crafted for purity and taste.
            </p>
          </motion.div>
        </section>

        {/* INGREDIENT REVEAL (15–40%) */}
        <section
          id="products"
          className="h-[150vh] flex items-center justify-start px-6 md:px-24"
        >
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ amount: 0.5 }}
            className="max-w-xl text-left"
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 drop-shadow-2xl">
              Pure ingredients.<br />
              <span className="text-brand-saffron">Honest sourcing.</span>
            </h2>
            <p className="text-xl text-white/80 mb-4 drop-shadow">
              Every spice is carefully selected and processed to preserve its natural strength.
            </p>
            <p className="text-xl text-white/60 drop-shadow">
              From farm to kitchen, purity remains untouched.
            </p>
          </motion.div>
        </section>

        {/* PURITY & HEALTH (40–65%) */}
        <section
          id="purity"
          className="h-[150vh] flex items-center justify-end px-6 md:px-24"
        >
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ amount: 0.5 }}
            className="max-w-xl text-right"
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 drop-shadow-2xl">
              Residue-free.<br />
              <span className="text-brand-yellow">Health-first.</span>
            </h2>
            <ul className="space-y-4 text-xl text-white/80 drop-shadow">
              <li>No harmful chemicals. No compromise.</li>
              <li>Clean spices for a healthier India.</li>
              <li>Made for families who value purity.</li>
            </ul>
          </motion.div>
        </section>

        {/* FLAVOR & EXPERIENCE (65–85%) */}
        <section
          id="health"
          className="h-[150vh] flex items-center justify-start md:justify-center px-6 md:px-24"
        >
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ amount: 0.5 }}
            className="max-w-2xl text-left md:text-center mt-[20vh]"
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 drop-shadow-2xl">
              Rich flavor.<br />
              Real taste.
            </h2>
            <p className="text-xl text-white/80 mb-4 drop-shadow">
              Every pinch delivers depth, aroma, and authenticity.
            </p>
            <p className="text-xl text-white/60 drop-shadow">
              Experience spices the way they were meant to be.
            </p>
          </motion.div>
        </section>

        {/* REASSEMBLY (85–100%) */}
        <section
          className="h-[120vh] flex flex-col items-center justify-center text-center px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ amount: 0.5 }}
            className="max-w-3xl"
          >
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 drop-shadow-2xl">
              Bring purity to your kitchen.
            </h2>
            <p className="text-2xl text-white/80 mb-12 drop-shadow">
              The Indian Masale. <span className="text-brand-saffron font-medium">Made for every home.</span>
            </p>

            <Link href="#shop-products" className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-brand-red to-brand-saffron text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(255,122,0,0.4)] transition-all hover:scale-105">
              Explore Our Masalas ↓
            </Link>
          </motion.div>
        </section>
        </div>
      </div>

      {/* CONTINUOUS DIRECTORY OF PRODUCTS */}
      <div id="shop-products" className="relative z-20 w-full bg-[#050505]">
        {products.map((product) => (
          <ProductScrollSection key={product.id} product={product} />
        ))}
      </div>
      
    </main>
  );
}
