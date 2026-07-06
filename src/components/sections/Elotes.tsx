"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { elotes } from "@/data/menu";

export default function Elotes() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="elotes"
      ref={ref}
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: "#080808" }}
    >
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 20% 50%, #fbbf24 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color: "#fbbf24" }}>
            — Tradición Mexicana —
          </span>
          <h2
            className="section-title text-white mt-2"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            ELO<span style={{ color: "#fbbf24" }}>TES</span> 🌽
          </h2>
          <p className="text-gray-400 mt-3 max-w-lg mx-auto text-lg">
            Preparados con el sabor auténtico que conoces y amas
          </p>
        </motion.div>

        {/* Elotes cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {elotes.map((item, i) => (
            <motion.div
              key={item.id}
              className="group relative overflow-hidden rounded-3xl"
              style={{
                background: "linear-gradient(145deg, #111111, #1a1a1a)",
                border: "1px solid rgba(251,191,36,0.15)",
              }}
              initial={{ opacity: 0, x: i === 0 ? -60 : 60 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              whileHover={{
                y: -8,
                boxShadow: "0 25px 60px rgba(251,191,36,0.2), 0 8px 30px rgba(0,0,0,0.5)",
                borderColor: "rgba(251,191,36,0.4)",
              }}
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                  style={{ backgroundImage: `url('${item.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/40 to-amber-800/40" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />

                {/* Badge */}
                <div
                  className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-bold"
                  style={{ background: "rgba(251,191,36,0.9)", color: "#1a1a1a" }}
                >
                  {item.badge}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-3xl font-bold text-white mb-2">
                  {item.name}
                </h3>
                <p className="text-gray-400 mb-6">{item.description}</p>

                <motion.button
                  className="w-full py-3 rounded-2xl font-bold text-[#1a1a1a] text-sm uppercase tracking-wider"
                  style={{ background: "linear-gradient(135deg, #fbbf24, #d97706)" }}
                  whileHover={{
                    boxShadow: "0 0 25px rgba(251,191,36,0.4)",
                    scale: 1.02,
                  }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() =>
                    window.open(
                      `https://wa.me/15551234567?text=Quiero%20ordenar%20${encodeURIComponent(item.name)}`,
                      "_blank"
                    )
                  }
                >
                  Ordenar ahora
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
