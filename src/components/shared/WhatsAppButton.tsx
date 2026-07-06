"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const phoneNumber = "15551234567"; // Replace with actual number
  const message = encodeURIComponent(
    "¡Hola! Me gustaría hacer un pedido de Standing Dog 🌭"
  );

  return (
    <AnimatePresence>
      <motion.a
        href={`https://wa.me/${phoneNumber}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float group"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Contactar por WhatsApp"
      >
        <div className="relative">
          {/* Pulse ring */}
          <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30" />
          
          {/* Button */}
          <div className="relative flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white rounded-full px-4 py-3 shadow-2xl transition-colors duration-300">
            <MessageCircle className="w-6 h-6" fill="currentColor" />
            <span className="hidden md:block font-semibold text-sm whitespace-nowrap">
              Ordenar ahora
            </span>
          </div>
        </div>
      </motion.a>
    </AnimatePresence>
  );
}
