"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart, Star, Leaf, Smile } from "lucide-react";

const values = [
  {
    icon: Star,
    title: "Calidad Premium",
    description:
      "Usamos solo los mejores ingredientes para garantizar que cada bocado sea excepcional.",
    color: "#ffd700",
  },
  {
    icon: Leaf,
    title: "Ingredientes Frescos",
    description:
      "Todo se prepara diariamente con ingredientes frescos y naturales, sin compromisos.",
    color: "#22c55e",
  },
  {
    icon: Smile,
    title: "Servicio Amigable",
    description:
      "Nuestro equipo está siempre listo para hacerte sentir como en casa.",
    color: "#ff6200",
  },
  {
    icon: Heart,
    title: "Hecho con Amor",
    description:
      "Cada producto refleja la pasión y dedicación que ponemos en lo que hacemos.",
    color: "#ec4899",
  },
];

export default function AboutUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="nosotros"
      ref={ref}
      className="py-24 md:py-32 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #080808 0%, #0d0b09 50%, #080808 100%)",
      }}
    >
      {/* Decorative */}
      <div
        className="absolute right-0 top-0 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: "#ff6200" }}
      />
      <div
        className="absolute left-0 bottom-0 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: "#ff6200" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span
              className="text-xs font-bold uppercase tracking-[0.3em]"
              style={{ color: "#ff6200" }}
            >
              — Nuestra Historia —
            </span>
            <h2
              className="section-title text-white mt-3"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              QUIÉNES <br />
              <span style={{ color: "#ff6200" }}>SOMOS</span>
            </h2>

            <div className="mt-6 space-y-4 text-gray-400 text-lg leading-relaxed">
              <p>
                <strong className="text-white">Standing Dog</strong> nació con una misión
                simple: llevar el auténtico sabor americano del street food a tu comunidad.
              </p>
              <p>
                Cada hot dog, cada elote, cada agua fresca está preparada con los mejores
                ingredientes y el cuidado que mereces. Somos más que un negocio — somos
                parte de tu familia.
              </p>
              <p>
                Con{" "}
                <span style={{ color: "#ff6200" }}>ingredientes frescos diariamente</span>,
                un equipo apasionado y el compromiso de la excelencia, continuamos
                creciendo gracias a ti.
              </p>
            </div>

            <motion.button
              className="mt-8 px-8 py-4 rounded-full font-bold text-white uppercase tracking-wider"
              style={{
                background: "linear-gradient(135deg, #ff6200, #d94f00)",
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 35px rgba(255,98,0,0.5)",
              }}
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                document.getElementById("ubicacion")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Visítanos hoy 📍
            </motion.button>
          </motion.div>

          {/* Values grid */}
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                className="p-6 rounded-2xl"
                style={{
                  background: "linear-gradient(145deg, #111111, #1a1a1a)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.12 }}
                whileHover={{
                  y: -5,
                  borderColor: `${val.color}44`,
                  boxShadow: `0 15px 40px ${val.color}22`,
                }}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: `${val.color}22`, border: `1px solid ${val.color}44` }}
                >
                  <val.icon size={24} style={{ color: val.color }} />
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-2">
                  {val.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{val.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
