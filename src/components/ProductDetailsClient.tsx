"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Product } from "@/lib/products";
import { useCart } from "@/components/CartProvider";
import { Minus, Plus, ShoppingCart } from "lucide-react";

export default function ProductDetailsClient({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      weight: product.weight,
      image: `/images/${product.imageFolder}/ezgif-frame-001.jpg`,
      quantity: quantity
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.2 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="max-w-md w-full ml-0 lg:ml-auto right-0"
    >
      <div className="bg-[#0A0A0C]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 xl:p-10 shadow-2xl pointer-events-auto">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-2 drop-shadow-lg text-white">
          {product.name}
        </h2>
        <div className="flex items-center gap-4 mb-8">
          <span className="text-2xl font-semibold text-brand-saffron">₹{product.price}</span>
          <span className="px-3 py-1 rounded-full bg-white/10 text-white/80 text-sm font-medium border border-white/5">
            {product.weight}
          </span>
        </div>

        <div className="space-y-6 mb-10">
          <div>
            <h3 className="text-sm font-medium text-white/40 uppercase tracking-wider mb-2">Description</h3>
            <p className="text-lg text-white/80 leading-relaxed drop-shadow-sm font-light">
              {product.description}
            </p>
          </div>
        </div>

        <div className="space-y-6 pt-6 border-t border-white/10">
          <div className="flex justify-between items-center bg-black/40 rounded-2xl p-2 border border-white/5">
            <span className="pl-4 text-white/60 font-medium">Quantity</span>
            <div className="flex items-center gap-4 bg-white/5 rounded-xl px-2 py-1">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-2 text-white/60 hover:text-white transition-colors"
                disabled={quantity <= 1}
              >
                <Minus className="w-5 h-5" />
              </button>
              <span className="w-4 text-center font-semibold text-lg">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-2 text-white/60 hover:text-white transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full relative group overflow-hidden rounded-2xl p-[1px]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-brand-red to-brand-saffron opacity-80" />
            <div className="relative px-8 py-5 bg-[#0A0A0C] group-hover:bg-opacity-0 transition-colors duration-300 rounded-2xl flex items-center justify-center gap-3">
              <ShoppingCart className="w-5 h-5 text-white" />
              <span className="font-bold text-lg tracking-wide text-white">Add to Cart</span>
              <span className="font-bold text-lg text-white/60">·</span>
              <span className="font-bold text-lg text-white">₹{product.price * quantity}</span>
            </div>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
