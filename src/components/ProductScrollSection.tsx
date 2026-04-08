"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { Product } from "@/lib/products";
import ProductCanvasSequence from "./ProductCanvasSequence";
import ProductDetailsClient from "./ProductDetailsClient";

export default function ProductScrollSection({ product }: { product: Product }) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { margin: "0px" });

  return (
    <section 
      ref={sectionRef} 
      className={`h-[300vh] relative w-full border-t border-white/5 transition-all duration-700 ${isInView ? "z-[15]" : "z-[5]"}`}
    >
      {/* 
        Sticky container wrapper for the product section.
        This entire container sticks to the top of the viewport
        while the user scrolls through the 300vh height.
      */}
      <div className="sticky top-0 h-screen w-full flex flex-col lg:flex-row overflow-hidden bg-[#050505]">
        
        {/* LEFT Column - Sticky Canvas */}
        <div className="w-full lg:w-1/2 h-[50vh] lg:h-full relative z-0">
          <ProductCanvasSequence 
            imageFolder={product.imageFolder} 
            frameCount={product.frameCount} 
            sectionRef={sectionRef} 
          />
        </div>

        {/* RIGHT Column - Interactive Product Details */}
        <div className="w-full lg:w-1/2 h-[50vh] lg:h-full relative z-10 flex items-center justify-center p-6 md:p-12 xl:p-20 bg-brand-charcoal lg:bg-transparent">
          <ProductDetailsClient product={product} />
        </div>

      </div>
    </section>
  );
}
