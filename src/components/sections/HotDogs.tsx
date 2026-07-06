"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { hotDogs } from "@/data/menu";

export default function HotDogs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="hot-dogs"
      ref={ref}
      aria-labelledby="hot-dogs-title"
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #080808 0%, #0f0805 50%, #080808 100%)" }}
    >
      {/* Decorative glow */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none"
        aria-hidden="true"
        style={{ background: "radial-gradient(ellipse at 80% 50%, #ff6200 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.header
          className="mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color: "#ff6200" }}>
            — Especialidad de la casa —
          </p>
          <h2
            id="hot-dogs-title"
            className="section-title text-white mt-2"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            HOT <span style={{ color: "#ff6200" }}>DOGS</span>{" "}
            <span aria-hidden="true">🌭</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl text-lg">
            Nuestros hot dogs son preparados con los mejores ingredientes frescos y la sazón perfecta
          </p>

          {/* Ingredients list as semantically meaningful content */}
          <div className="flex flex-wrap gap-2 mt-6" role="list" aria-label="Ingredientes incluidos en nuestros hot dogs">
            {["Mayonesa", "Mostaza", "Catsup", "Cebolla Asada", "Jalapeño Asado"].map((ing) => (
              <span
                key={ing}
                role="listitem"
                className="px-3 py-1 rounded-full text-xs font-medium border"
                style={{ borderColor: "rgba(255,98,0,0.3)", background: "rgba(255,98,0,0.08)", color: "#ff9966" }}
              >
                {ing}
              </span>
            ))}
          </div>
        </motion.header>

        {/* Hot Dogs grid */}
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-8 list-none" aria-label="Lista de hot dogs disponibles">
          {hotDogs.map((dog, i) => (
            <li key={dog.id}>
              <motion.article
                className="group relative overflow-hidden rounded-3xl h-full"
                style={{
                  background: "linear-gradient(145deg, #111111, #1a1a1a)",
                  border: "1px solid rgba(255,98,0,0.1)",
                }}
                initial={{ opacity: 0, y: 60 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{
                  y: -10,
                  boxShadow: "0 25px 60px rgba(255,98,0,0.25), 0 8px 30px rgba(0,0,0,0.5)",
                  borderColor: "rgba(255,98,0,0.4)",
                }}
                aria-label={`${dog.name} - ${dog.description}`}
              >
                {/* Product image */}
                <figure className="relative h-52 overflow-hidden m-0">
                  <Image
                    src={dog.image}
                    alt={`${dog.name} de Standing Dog preparado con ${dog.ingredients.join(", ")}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${dog.color} opacity-40`}
                    aria-hidden="true"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" aria-hidden="true" />

                  {/* Badge */}
                  <figcaption
                    className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-bold text-white"
                    style={{ background: "rgba(255,98,0,0.9)", backdropFilter: "blur(10px)" }}
                  >
                    {dog.badge}
                  </figcaption>
                </figure>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold text-white mb-2">{dog.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{dog.description}</p>

                  {/* Ingredients */}
                  <div aria-label="Ingredientes" className="space-y-1.5">
                    <p className="sr-only">Ingredientes:</p>
                    {dog.ingredients.map((ing) => (
                      <div key={ing} className="flex items-center gap-2 text-sm text-gray-300">
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#ff6200" }} aria-hidden="true" />
                        <span>{ing}</span>
                      </div>
                    ))}
                  </div>

                  {/* Order button */}
                  <motion.a
                    href={`https://wa.me/15551234567?text=Quiero%20ordenar%20${encodeURIComponent(dog.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full mt-6 py-3 rounded-2xl font-bold text-white text-sm uppercase tracking-wider text-center"
                    style={{ background: "linear-gradient(135deg, #ff6200, #d94f00)" }}
                    whileHover={{ boxShadow: "0 0 25px rgba(255,98,0,0.5)", scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    aria-label={`Ordenar ${dog.name} por WhatsApp`}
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
