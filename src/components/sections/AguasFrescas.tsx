"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { aguasFrescas } from "@/data/menu";

export default function AguasFrescas() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="aguas"
      ref={ref}
      aria-labelledby="aguas-title"
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: "#080808" }}
    >
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        aria-hidden="true"
        style={{ background: "radial-gradient(ellipse at 50% 50%, #06b6d4 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.header
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color: "#06b6d4" }}>
            — Hechas con Frutas Naturales —
          </p>
          <h2
            id="aguas-title"
            className="section-title text-white mt-2"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            AGUAS <span style={{ color: "#06b6d4" }}>FRESCAS</span>{" "}
            <span aria-hidden="true">🥤</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-lg mx-auto text-lg">
            9 sabores únicos preparados diariamente con ingredientes frescos y naturales
          </p>
        </motion.header>

        {/* Aguas grid */}
        <ul
          className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 list-none"
          aria-label="Lista de aguas frescas disponibles en Standing Dog"
        >
          {aguasFrescas.map((agua, i) => (
            <li key={agua.id}>
              <motion.article
                className="group relative overflow-hidden rounded-2xl"
                style={{
                  background: "linear-gradient(145deg, #111111, #1a1a1a)",
                  border: "1px solid rgba(255,255,255,0.05)",
                }}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  boxShadow: "0 20px 50px rgba(6,182,212,0.15), 0 8px 25px rgba(0,0,0,0.5)",
                  borderColor: "rgba(6,182,212,0.3)",
                }}
                aria-label={`${agua.name} — ${agua.description}`}
              >
                {/* Image */}
                <figure className="relative h-40 overflow-hidden m-0">
                  <Image
                    src={agua.image}
                    alt={`${agua.name} de Standing Dog — ${agua.description}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${agua.color} opacity-50 group-hover:opacity-40 transition-opacity duration-500`}
                    aria-hidden="true"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" aria-hidden="true" />
                </figure>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-display text-lg font-bold text-white leading-tight">{agua.name}</h3>
                  <p className="text-gray-500 text-xs mt-1 line-clamp-2">{agua.description}</p>
                </div>
              </motion.article>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
        >
          <motion.a
            href="https://wa.me/15551234567?text=Quiero%20pedir%20una%20agua%20fresca"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 rounded-full font-bold text-white uppercase tracking-wider"
            style={{ background: "linear-gradient(135deg, #06b6d4, #0891b2)" }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(6,182,212,0.4)" }}
            whileTap={{ scale: 0.97 }}
            aria-label="Ordenar un agua fresca por WhatsApp"
          >
            Ordenar Agua Fresca{" "}
            <span aria-hidden="true">🥤</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
