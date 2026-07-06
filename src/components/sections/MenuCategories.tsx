"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { menuCategories } from "@/data/menu";
import { ArrowRight } from "lucide-react";

export default function MenuCategories() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="menu" ref={ref} className="py-24 md:py-32 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <motion.span
            className="inline-block text-xs font-bold uppercase tracking-[0.3em] mb-4"
            style={{ color: "#ff6200" }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            — Nuestro Menú —
          </motion.span>
          <h2
            className="section-title text-white"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            ¿Qué te <span style={{ color: "#ff6200" }}>antoja</span> hoy?
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-lg">
            Escoge tu categoría favorita y descubre todo lo que tenemos para ti
          </p>
        </motion.div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuCategories.map((cat, i) => (
            <motion.a
              key={cat.id}
              href={cat.href}
              className="group relative overflow-hidden rounded-3xl cursor-pointer block"
              style={{ height: "320px" }}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              whileHover={{ y: -8 }}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector(cat.href)?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {/* Background image */}
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url('${cat.image}')` }}
              />

              {/* Gradient overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-70 group-hover:opacity-60 transition-opacity duration-500`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              {/* Orange glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
                style={{
                  boxShadow: "inset 0 0 60px rgba(255,98,0,0.3)",
                }}
              />

              {/* Count badge */}
              <div
                className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold text-white"
                style={{ background: "rgba(255,98,0,0.8)", backdropFilter: "blur(10px)" }}
              >
                {cat.count} items
              </div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 z-10">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {cat.emoji}
                </div>
                <h3 className="font-display text-3xl font-bold text-white uppercase mb-2">
                  {cat.name}
                </h3>
                <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                  {cat.description}
                </p>
                <div
                  className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider translate-y-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400"
                  style={{ color: "#ff6200" }}
                >
                  Ver más <ArrowRight size={16} />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
