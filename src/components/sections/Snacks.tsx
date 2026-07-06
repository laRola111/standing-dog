"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { snacks } from "@/data/menu";

export default function Snacks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="snacks"
      ref={ref}
      aria-labelledby="snacks-title"
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #080808 0%, #0f0a04 50%, #080808 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.header
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color: "#f59e0b" }}>
            — Para Botanear —
          </p>
          <h2
            id="snacks-title"
            className="section-title text-white mt-2"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            SNA<span style={{ color: "#f59e0b" }}>CKS</span>{" "}
            <span aria-hidden="true">🍿</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-lg mx-auto text-lg">
            Los mejores antojitos para acompañar tu hot dog favorito
          </p>
        </motion.header>

        {/* Snacks grid */}
        <ul
          className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 list-none"
          aria-label="Lista de snacks disponibles en Standing Dog"
        >
          {snacks.map((snack, i) => (
            <li key={snack.id}>
              <motion.article
                className="group relative overflow-hidden rounded-2xl"
                style={{
                  background: "linear-gradient(145deg, #111111, #1a1a1a)",
                  border: "1px solid rgba(245,158,11,0.1)",
                }}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{
                  y: -8,
                  boxShadow: "0 20px 50px rgba(245,158,11,0.2), 0 8px 25px rgba(0,0,0,0.5)",
                  borderColor: "rgba(245,158,11,0.35)",
                }}
                aria-label={`${snack.name} — ${snack.description}`}
              >
                {/* Image */}
                <figure className="relative h-44 overflow-hidden m-0">
                  <Image
                    src={snack.image}
                    alt={`${snack.name} en Standing Dog — ${snack.description}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-600/30 to-yellow-800/30" aria-hidden="true" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" aria-hidden="true" />

                  <figcaption
                    className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-bold"
                    style={{ background: "rgba(245,158,11,0.9)", color: "#1a1a1a" }}
                  >
                    {snack.badge}
                  </figcaption>
                </figure>

                <div className="p-4">
                  <h3 className="font-display text-xl font-bold text-white">{snack.name}</h3>
                  <p className="text-gray-500 text-xs mt-1">{snack.description}</p>
                </div>
              </motion.article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
