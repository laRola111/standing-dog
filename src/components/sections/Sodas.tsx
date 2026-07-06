"use client";

import { useRef, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { sodas } from "@/data/menu";

export default function Sodas() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    dragFree: true,
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section
      id="sodas"
      ref={ref}
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: "#080808" }}
    >
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 50%, #cc0000 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span
              className="text-xs font-bold uppercase tracking-[0.3em]"
              style={{ color: "#ef4444" }}
            >
              — Para Refrescarte —
            </span>
            <h2
              className="section-title text-white mt-2"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              SO<span style={{ color: "#ef4444" }}>DAS</span> 🥫
            </h2>
            <p className="text-gray-400 mt-2 text-lg max-w-md">
              Las bebidas perfectas para acompañar tu orden
            </p>
          </div>

          {/* Carousel controls */}
          <div className="flex gap-3">
            <motion.button
              onClick={scrollPrev}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#ef4444] hover:text-[#ef4444] transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Anterior"
            >
              <ChevronLeft size={20} />
            </motion.button>
            <motion.button
              onClick={scrollNext}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#ef4444] hover:text-[#ef4444] transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Siguiente"
            >
              <ChevronRight size={20} />
            </motion.button>
          </div>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          <div className="embla" ref={emblaRef}>
            <div className="embla__container">
              {sodas.map((soda, i) => (
                <div key={soda.id} className="embla__slide">
                  <motion.div
                    className="group relative overflow-hidden rounded-3xl h-72"
                    style={{
                      background: "linear-gradient(145deg, #111111, #1a1a1a)",
                      border: "1px solid rgba(255,255,255,0.05)",
                    }}
                    whileHover={{
                      y: -8,
                      borderColor: `${soda.color}66`,
                      boxShadow: `0 20px 50px ${soda.color}33, 0 8px 25px rgba(0,0,0,0.5)`,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Color circle bg */}
                    <div
                      className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-20 -translate-y-8 translate-x-8"
                      style={{ background: soda.color }}
                    />

                    {/* Image */}
                    <div className="relative h-44 flex items-center justify-center p-4">
                      <div
                        className="w-full h-full bg-cover bg-center bg-no-repeat group-hover:scale-110 transition-transform duration-500"
                        style={{
                          backgroundImage: `url('${soda.image}')`,
                          backgroundSize: "contain",
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div className="p-4 text-center">
                      <h3
                        className="font-display text-xl font-bold"
                        style={{ color: soda.color }}
                      >
                        {soda.name}
                      </h3>
                      <p className="text-gray-500 text-xs mt-1">Bebida fría</p>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
