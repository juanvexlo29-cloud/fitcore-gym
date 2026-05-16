import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Lista de enlaces para iterar fácilmente
  const navLinks = [
    { name: 'Inicio', href: '#' },
    { name: 'Entrenamiento', href: '#' },
    { name: 'Planes', href: '#' },
    { name: 'Comunidad', href: '#' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-2xl font-black tracking-tighter uppercase text-text-primary cursor-pointer">
          FIT<span className="text-brand-neon">CORE</span>
        </div>

        {/* Navegación Desktop */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-text-secondary hover:text-brand-neon transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-brand-neon text-background font-bold px-6 py-2.5 rounded-xl hover:shadow-[0_0_15px_rgba(204,255,0,0.4)] transition-all duration-300 cursor-pointer">
            Únete Ahora
          </button>
        </div>

        {/* Botón Menú Mobile */}
        <button
          className="md:hidden text-text-primary focus:outline-none cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menú Desplegable Mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden absolute top-20 left-0 right-0 bg-surface/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col space-y-6 shadow-2xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-text-primary hover:text-brand-neon transition-colors"
                onClick={() => setIsOpen(false)} // Cierra el menú al hacer click
              >
                {link.name}
              </a>
            ))}
            <button className="w-full bg-brand-neon text-background font-bold px-6 py-3 rounded-xl cursor-pointer">
              Únete Ahora
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}