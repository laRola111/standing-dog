"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const handleScrollDown = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  // Floating particles
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    emoji: ["🌭", "🌽", "🍉", "🥤", "🍿", "🔥", "⭐"][i % 7],
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: i * 0.4,
    size: Math.random() * 20 + 20,
  }));

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0d0d0d 0%, #080808 100%)" }}
    >
      {/* Background image */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage:
              "url('/images/hotdog.jpg')",
          }}
        />
      </motion.div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, rgba(255,98,0,0.15) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,8,8,0.5) 0%, rgba(8,8,8,0.2) 50%, rgba(8,8,8,0.95) 100%)",
        }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 z-[1] opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,98,0,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,98,0,0.3) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 z-[3] pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute select-none"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              fontSize: `${p.size}px`,
              opacity: 0.15,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, -5, 0],
              opacity: [0.1, 0.25, 0.1],
            }}
            transition={{
              duration: 5 + p.delay,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {p.emoji}
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <motion.div
        className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto"
        style={{ opacity }}
      >
        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8"
          style={{
            borderColor: "rgba(255,98,0,0.4)",
            background: "rgba(255,98,0,0.1)",
            backdropFilter: "blur(10px)",
          }}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <span className="text-sm">🔥</span>
          <span
            className="text-xs font-bold uppercase tracking-[0.2em]"
            style={{ color: "#ff6200" }}
          >
            Premium Street Food
          </span>
          <span className="text-sm">🔥</span>
        </motion.div>

        {/* Main title */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            className="font-display font-bold text-white leading-none"
            style={{ fontSize: "clamp(4rem, 12vw, 9rem)", lineHeight: 0.9 }}
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            STANDING
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-8">
          <motion.h1
            className="font-display font-bold leading-none"
            style={{
              fontSize: "clamp(4rem, 12vw, 9rem)",
              lineHeight: 0.9,
              color: "#ff6200",
              WebkitTextStroke: "1px #ff6200",
            }}
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            DOG
          </motion.h1>
        </div>

        {/* Tagline */}
        <motion.p
          className="text-gray-300 text-lg md:text-2xl font-light max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          El auténtico sabor americano de las calles.
          <br />
          <span style={{ color: "#ff6200" }}>Hot Dogs, Elotes, Frutas Frescas y más.</span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
        >
          <motion.button
            onClick={() =>
              document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-8 py-4 rounded-full font-bold text-white text-lg uppercase tracking-wider transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #ff6200, #d94f00)",
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 40px rgba(255,98,0,0.6), 0 0 80px rgba(255,98,0,0.2)",
            }}
            whileTap={{ scale: 0.97 }}
          >
            Ver Menú 🌭
          </motion.button>
          <motion.button
            onClick={() =>
              document.getElementById("ubicacion")?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-8 py-4 rounded-full font-bold text-white text-lg uppercase tracking-wider border border-white/20 hover:border-[#ff6200]/60 backdrop-blur transition-all duration-300"
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,98,0,0.1)" }}
            whileTap={{ scale: 0.97 }}
          >
            Encuéntranos 📍
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="flex justify-center gap-8 mt-16 pt-8 border-t border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.1 }}
        >
          {[
            { number: "6+", label: "Categorías" },
            { number: "30+", label: "Productos" },
            { number: "100%", label: "Fresco" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="font-display text-3xl md:text-4xl font-bold"
                style={{ color: "#ff6200" }}
              >
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm mt-1 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-gray-400 hover:text-[#ff6200] transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        aria-label="Scroll hacia abajo"
      >
        <span className="text-xs uppercase tracking-[0.2em]">Explorar</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={24} />
        </motion.div>
      </motion.button>
    </section>
  );
}
