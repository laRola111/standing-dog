"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { fruits } from "@/data/menu";

export default function FreshFruits() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="frutas"
      ref={ref}
      aria-labelledby="frutas-title"
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #080808 0%, #0a0808 50%, #080808 100%)" }}
    >
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        aria-hidden="true"
        style={{ background: "radial-gradient(ellipse at 80% 20%, #ec4899 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.header
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color: "#ec4899" }}>
            — 100% Natural —
          </p>
          <h2
            id="frutas-title"
            className="section-title text-white mt-2"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            FRUTAS <span style={{ color: "#ec4899" }}>FRESCAS</span>{" "}
            <span aria-hidden="true">🍉</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-lg mx-auto text-lg">
            Frutas naturales de temporada preparadas con chamoy, chile y limón
          </p>
        </motion.header>

        {/* Fruits grid */}
        <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 list-none" aria-label="Vasos de frutas frescas disponibles">
          {fruits.map((fruit, i) => (
            <li key={fruit.id}>
              <motion.article
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                style={{
                  background: "linear-gradient(145deg, #111111, #1a1a1a)",
                  border: "1px solid rgba(236,72,153,0.1)",
                  height: "220px",
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{
                  y: -6,
                  boxShadow: "0 20px 50px rgba(236,72,153,0.2), 0 8px 25px rgba(0,0,0,0.5)",
                  borderColor: "rgba(236,72,153,0.35)",
                }}
                aria-label={fruit.name}
              >
                {/* Image */}
                <figure className="absolute inset-0 m-0">
                  <Image
                    src={fruit.image}
                    alt={`${fruit.name} de Standing Dog — ${fruit.description}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-600"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-600/30 to-rose-800/30" aria-hidden="true" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" aria-hidden="true" />
                </figure>

                {/* Content overlay */}
                <figcaption className="absolute inset-0 flex flex-col justify-end p-4 z-10">
                  <h3 className="font-display text-xl font-bold text-white">{fruit.name}</h3>
                  <p className="text-gray-300 text-xs mt-1 line-clamp-2">{fruit.description}</p>
                </figcaption>
              </motion.article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
