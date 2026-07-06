"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Menú", href: "#menu" },
  { label: "Hot Dogs", href: "#hot-dogs" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Ubicación", href: "#ubicacion" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#080808]/95 backdrop-blur-md border-b border-[#ff6200]/20 shadow-lg shadow-black/50"
            : "bg-transparent"
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <motion.button
              onClick={() => handleNavClick("#inicio")}
              className="flex items-center gap-2 group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="text-2xl">🌭</span>
              <div className="flex flex-col leading-none">
                <span
                  className="font-display text-white text-xl tracking-wider uppercase font-bold"
                  style={{ color: "#ff6200" }}
                >
                  Standing
                </span>
                <span className="font-display text-white text-xl tracking-wider uppercase font-bold">
                  Dog
                </span>
              </div>
            </motion.button>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <motion.button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="nav-link text-sm font-medium text-gray-300 hover:text-[#ff6200] transition-colors duration-300 tracking-wide uppercase"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                onClick={() =>
                  window.open(
                    "https://wa.me/15551234567?text=Hola%2C%20me%20gustar%C3%ADa%20hacer%20un%20pedido",
                    "_blank"
                  )
                }
                className="px-5 py-2.5 rounded-full text-sm font-bold text-white uppercase tracking-wider transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, #ff6200, #d94f00)",
                }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 25px rgba(255,98,0,0.5)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                Ordenar 🌭
              </motion.button>
            </div>

            {/* Mobile toggle */}
            <motion.button
              className="md:hidden text-white p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col pt-20 px-6 pb-8"
            style={{
              background:
                "linear-gradient(180deg, rgba(8,8,8,0.98) 0%, rgba(20,10,5,0.98) 100%)",
              backdropFilter: "blur(20px)",
            }}
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="flex flex-col gap-2 mt-4">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left py-4 text-3xl font-display font-bold uppercase text-white hover:text-[#ff6200] transition-colors border-b border-white/10"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                onClick={() => {
                  setMobileOpen(false);
                  window.open(
                    "https://wa.me/15551234567?text=Hola%2C%20me%20gustar%C3%ADa%20hacer%20un%20pedido",
                    "_blank"
                  );
                }}
                className="mt-6 py-4 rounded-2xl text-xl font-display font-bold text-white uppercase tracking-wider"
                style={{
                  background: "linear-gradient(135deg, #ff6200, #d94f00)",
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                whileTap={{ scale: 0.95 }}
              >
                🌭 Ordenar ahora
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
