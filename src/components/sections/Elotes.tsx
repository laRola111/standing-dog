"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { elotes } from "@/data/menu";

export default function Elotes() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="elotes"
      ref={ref}
      aria-labelledby="elotes-title"
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: "#080808" }}
    >
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        aria-hidden="true"
        style={{ background: "radial-gradient(ellipse at 20% 50%, #fbbf24 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.header
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color: "#fbbf24" }}>
            — Tradición Mexicana —
          </p>
          <h2
            id="elotes-title"
            className="section-title text-white mt-2"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            ELO<span style={{ color: "#fbbf24" }}>TES</span>{" "}
            <span aria-hidden="true">🌽</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-lg mx-auto text-lg">
            Preparados con el sabor auténtico que conoces y amas — elote en mazorca y elote en vaso
          </p>
        </motion.header>

        {/* Elotes cards */}
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto list-none">
          {elotes.map((item, i) => (
            <li key={item.id}>
              <motion.article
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
                aria-label={`${item.name} — ${item.description}`}
              >
                {/* Product image */}
                <figure className="relative h-72 overflow-hidden m-0">
                  <Image
                    src={item.image}
                    alt={`${item.name} de Standing Dog preparado con sazón especial`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/40 to-amber-800/40" aria-hidden="true" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" aria-hidden="true" />
                  <figcaption
                    className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-bold"
                    style={{ background: "rgba(251,191,36,0.9)", color: "#1a1a1a" }}
                  >
                    {item.badge}
                  </figcaption>
                </figure>

                <div className="p-6">
                  <h3 className="font-display text-3xl font-bold text-white mb-2">{item.name}</h3>
                  <p className="text-gray-400 mb-6">{item.description}</p>

                  <motion.a
                    href={`https://wa.me/15551234567?text=Quiero%20ordenar%20${encodeURIComponent(item.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-3 rounded-2xl font-bold text-[#1a1a1a] text-sm uppercase tracking-wider text-center"
                    style={{ background: "linear-gradient(135deg, #fbbf24, #d97706)" }}
                    whileHover={{ boxShadow: "0 0 25px rgba(251,191,36,0.4)", scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    aria-label={`Ordenar ${item.name} por WhatsApp`}
                  >
                    Ordenar ahora
                  </motion.a>
                </div>
              </motion.article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
