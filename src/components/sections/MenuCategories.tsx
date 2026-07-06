"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { menuCategories } from "@/data/menu";
import { ArrowRight } from "lucide-react";

export default function MenuCategories() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="menu" ref={ref} aria-labelledby="menu-title" className="py-24 md:py-32 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.header
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <motion.p
            className="inline-block text-xs font-bold uppercase tracking-[0.3em] mb-4"
            style={{ color: "#ff6200" }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            — Nuestro Menú —
          </motion.p>
          <h2
            id="menu-title"
            className="section-title text-white"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            ¿Qué te <span style={{ color: "#ff6200" }}>antoja</span> hoy?
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-lg">
            Escoge tu categoría favorita y descubre todo lo que tenemos para ti
          </p>
        </motion.header>

        {/* Category grid as a nav for usability */}
        <nav aria-label="Categorías del menú de Standing Dog">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 list-none">
            {menuCategories.map((cat, i) => (
              <li key={cat.id}>
                <motion.a
                  href={cat.href}
                  className="group relative overflow-hidden rounded-3xl block"
                  style={{ height: "320px" }}
                  initial={{ opacity: 0, y: 60 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                  whileHover={{ y: -8 }}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(cat.href)?.scrollIntoView({ behavior: "smooth" });
                  }}
                  aria-label={`Ver ${cat.name} — ${cat.description}`}
                >
                  {/* Background image */}
                  <figure className="absolute inset-0 m-0 overflow-hidden">
                    <Image
                      src={cat.image}
                      alt={`Categoría ${cat.name} en Standing Dog — ${cat.description}`}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </figure>

                  {/* Gradient overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-70 group-hover:opacity-60 transition-opacity duration-500`}
                    aria-hidden="true"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" aria-hidden="true" />

                  {/* Orange glow on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
                    aria-hidden="true"
                    style={{ boxShadow: "inset 0 0 60px rgba(255,98,0,0.3)" }}
                  />

                  {/* Count badge */}
                  <div
                    className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold text-white"
                    style={{ background: "rgba(255,98,0,0.8)", backdropFilter: "blur(10px)" }}
                    aria-label={`${cat.count} productos en esta categoría`}
                  >
                    {cat.count} items
                  </div>

                  {/* Content */}
                  <figcaption className="absolute inset-0 flex flex-col justify-end p-6 z-10">
                    <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300" aria-hidden="true">
                      {cat.emoji}
                    </div>
                    <h3 className="font-display text-3xl font-bold text-white uppercase mb-2">{cat.name}</h3>
                    <p className="text-gray-300 text-sm mb-4 line-clamp-2">{cat.description}</p>
                    <div
                      className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider translate-y-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400"
                      style={{ color: "#ff6200" }}
                      aria-hidden="true"
                    >
                      Ver más <ArrowRight size={16} />
                    </div>
                  </figcaption>
                </motion.a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
