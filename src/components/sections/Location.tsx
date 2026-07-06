"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Clock, Phone, Navigation, MessageCircle } from "lucide-react";

const hours = [
  { day: "Lunes – Viernes", time: "10:00 AM – 9:00 PM", open: true },
  { day: "Sábado", time: "10:00 AM – 10:00 PM", open: true },
  { day: "Domingo", time: "10:00 AM – 10:00 PM", open: true },
];

export default function Location() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="ubicacion"
      ref={ref}
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: "#080808" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span
            className="text-xs font-bold uppercase tracking-[0.3em]"
            style={{ color: "#ff6200" }}
          >
            — Ven a visitarnos —
          </span>
          <h2
            className="section-title text-white mt-2"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            UBICA<span style={{ color: "#ff6200" }}>CIÓN</span> 📍
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map placeholder */}
          <motion.div
            className="relative overflow-hidden rounded-3xl"
            style={{
              height: "420px",
              background: "linear-gradient(145deg, #111111, #1a1a1a)",
              border: "1px solid rgba(255,98,0,0.2)",
            }}
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {/* Embed Google Maps iframe here when you have the real address */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.3059445135!2d-74.25986548248684!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2smx!4v1709000000000!5m2!1sen!2smx"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Standing Dog Location"
            />

            {/* Overlay pin */}
            <div className="absolute bottom-4 left-4 right-4">
              <div
                className="flex items-center gap-3 p-4 rounded-2xl"
                style={{
                  background: "rgba(8,8,8,0.9)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,98,0,0.3)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(255,98,0,0.2)" }}
                >
                  <MapPin size={20} style={{ color: "#ff6200" }} />
                </div>
                <div>
                  <p className="text-white font-medium text-sm">Standing Dog</p>
                  <p className="text-gray-400 text-xs">Tu ciudad, Estado</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Address */}
            <div
              className="p-6 rounded-3xl"
              style={{
                background: "linear-gradient(145deg, #111111, #1a1a1a)",
                border: "1px solid rgba(255,98,0,0.15)",
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(255,98,0,0.15)" }}
                >
                  <MapPin size={24} style={{ color: "#ff6200" }} />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white mb-1">
                    Dirección
                  </h3>
                  <p className="text-gray-400">
                    Calle Principal #123
                    <br />
                    Colonia Centro, Tu Ciudad
                    <br />
                    Estado, CP 00000
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div
              className="p-6 rounded-3xl"
              style={{
                background: "linear-gradient(145deg, #111111, #1a1a1a)",
                border: "1px solid rgba(255,98,0,0.15)",
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(255,98,0,0.15)" }}
                >
                  <Clock size={24} style={{ color: "#ff6200" }} />
                </div>
                <div className="w-full">
                  <h3 className="font-display text-xl font-bold text-white mb-4">
                    Horario
                  </h3>
                  <div className="space-y-2">
                    {hours.map((h) => (
                      <div
                        key={h.day}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-gray-400">{h.day}</span>
                        <div className="flex items-center gap-2">
                          <div
                            className="w-2 h-2 rounded-full"
                            style={{ background: h.open ? "#22c55e" : "#ef4444" }}
                          />
                          <span className="text-white font-medium">{h.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div
              className="p-6 rounded-3xl"
              style={{
                background: "linear-gradient(145deg, #111111, #1a1a1a)",
                border: "1px solid rgba(255,98,0,0.15)",
              }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(255,98,0,0.15)" }}
                >
                  <Phone size={24} style={{ color: "#ff6200" }} />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white mb-1">Teléfono</h3>
                  <p className="text-gray-400">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <motion.a
                href="https://wa.me/15551234567?text=Hola%20Standing%20Dog!"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-white text-sm uppercase tracking-wider"
                style={{ background: "#25D366" }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 0 25px rgba(37,211,102,0.4)",
                }}
                whileTap={{ scale: 0.97 }}
              >
                <MessageCircle size={18} />
                WhatsApp
              </motion.a>
              <motion.a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-white text-sm uppercase tracking-wider"
                style={{
                  background: "linear-gradient(135deg, #ff6200, #d94f00)",
                }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 0 25px rgba(255,98,0,0.5)",
                }}
                whileTap={{ scale: 0.97 }}
              >
                <Navigation size={18} />
                Cómo llegar
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
