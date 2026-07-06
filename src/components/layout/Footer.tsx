"use client";

import { motion } from "framer-motion";
import { Share2, Globe, Send, MapPin, Phone, Mail } from "lucide-react";

const quickLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Menú", href: "#menu" },
  { label: "Hot Dogs", href: "#hot-dogs" },
  { label: "Elotes", href: "#elotes" },
  { label: "Aguas Frescas", href: "#aguas" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Ubicación", href: "#ubicacion" },
];

const socials = [
  { icon: Share2, href: "#", label: "Instagram" },
  { icon: Globe, href: "#", label: "Facebook" },
  { icon: Send, href: "#", label: "Twitter" },
];

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-[#ff6200]/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">🌭</span>
              <div>
                <div className="font-display text-3xl font-bold" style={{ color: "#ff6200" }}>
                  STANDING
                </div>
                <div className="font-display text-3xl font-bold text-white -mt-1">
                  DOG
                </div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              El auténtico sabor americano de street food. Hot Dogs, Elotes,
              Frutas Frescas y mucho más.
            </p>
            <div className="flex gap-4 mt-6">
              {socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full border border-[#ff6200]/30 flex items-center justify-center text-gray-400 hover:text-[#ff6200] hover:border-[#ff6200] transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-white uppercase tracking-wider text-lg mb-6">
              Navegación
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#ff6200] transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-white uppercase tracking-wider text-lg mb-6">
              Contacto
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin size={18} className="text-[#ff6200] mt-0.5 flex-shrink-0" />
                <span className="text-sm">Tu ciudad, Estado, País</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone size={18} className="text-[#ff6200] flex-shrink-0" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail size={18} className="text-[#ff6200] flex-shrink-0" />
                <span className="text-sm">hola@standingdog.com</span>
              </li>
            </ul>

            <div className="mt-6 p-4 rounded-2xl border border-[#ff6200]/20 bg-[#ff6200]/5">
              <p className="text-xs text-gray-400 mb-1 font-medium uppercase tracking-wider">
                Horario
              </p>
              <p className="text-sm text-white">Lun – Vie: 10am – 9pm</p>
              <p className="text-sm text-white">Sáb – Dom: 10am – 10pm</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Standing Dog. Todos los derechos reservados.
          </p>
          <p className="text-gray-600 text-xs">
            Hecho con ❤️ por{" "}
            <span style={{ color: "#ff6200" }}>Rueda La Rola</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
