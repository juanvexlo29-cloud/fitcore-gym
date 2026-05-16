import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

// --- Íconos SVG nativos para redes sociales (Evita errores de TypeScript) ---
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

export default function Footer() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí puedes manejar la lógica de suscripción en el futuro
  };

  return (
    <footer className="w-full bg-surface border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* REJILLA PRINCIPAL */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/5">
          
          {/* COLUMNA 1: LOGO Y REDES */}
          <div className="flex flex-col space-y-5">
            <div className="text-2xl font-black tracking-tighter uppercase text-white">
              FIT<span className="text-brand-neon">CORE</span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
              Instalaciones de primer nivel, entrenadores expertos y una comunidad motivada para ayudarte a romper tus límites.
            </p>
            {/* Redes Sociales */}
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="p-2.5 rounded-xl bg-background border border-white/5 text-text-secondary hover:text-brand-neon hover:border-brand-neon/30 transition-all duration-300">
                <TwitterIcon />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-background border border-white/5 text-text-secondary hover:text-brand-neon hover:border-brand-neon/30 transition-all duration-300">
                <FacebookIcon />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-background border border-white/5 text-text-secondary hover:text-brand-neon hover:border-brand-neon/30 transition-all duration-300">
                <InstagramIcon />
              </a>
            </div>
          </div>

          {/* COLUMNA 2: ENLACES RÁPIDOS */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">
              Explorar
            </h4>
            <ul className="flex flex-col space-y-2.5 text-sm">
              <li>
                <a href="#" className="text-text-secondary hover:text-brand-neon transition-colors">Inicio</a>
              </li>
              <li>
                <a href="#" className="text-text-secondary hover:text-brand-neon transition-colors">Programas</a>
              </li>
              <li>
                <a href="#" className="text-text-secondary hover:text-brand-neon transition-colors">Entrenadores</a>
              </li>
              <li>
                <a href="#" className="text-text-secondary hover:text-brand-neon transition-colors">Planes de Membresía</a>
              </li>
            </ul>
          </div>

          {/* COLUMNA 3: CONTACTO Y HORARIOS */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">
              Contacto & Horarios
            </h4>
            <ul className="flex flex-col space-y-3 text-sm text-text-secondary">
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-brand-neon shrink-0" />
                <span>Av. Rendimiento 123, Bogotá</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-neon shrink-0" />
                <span>+57 (300) 123-4567</span>
              </li>
              <li className="flex items-start gap-3 pt-1">
                <span className="text-xs bg-background border border-white/5 text-brand-neon px-2.5 py-1 rounded-md font-semibold shrink-0">
                  L-V
                </span>
                <span>5:00 AM - 10:00 PM</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-xs bg-background border border-white/5 text-brand-neon px-2.5 py-1 rounded-md font-semibold shrink-0">
                  S-D
                </span>
                <span>7:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>

          {/* COLUMNA 4: SUSCRIPCIÓN NEWSLETTER */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">
              Newsletter
            </h4>
            <p className="text-text-secondary text-sm leading-relaxed">
              Suscríbete para recibir consejos semanales de entrenamiento y ofertas VIP.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col space-y-2.5 pt-2">
              <div className="relative flex items-center">
                <Mail className="absolute left-4 w-4 h-4 text-text-secondary" />
                <input
                  type="email"
                  placeholder="Tu correo electrónico"
                  required
                  className="w-full bg-background border border-white/10 text-white rounded-xl py-3.5 pl-11 pr-4 text-sm outline-hidden focus:border-brand-neon/40 focus:ring-1 focus:ring-brand-neon/30 transition-all duration-300 placeholder:text-text-secondary/50"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-brand-neon text-background font-extrabold text-sm py-3.5 rounded-xl hover:brightness-110 transition-all duration-300 cursor-pointer"
              >
                Suscribirse
              </button>
            </form>
          </div>

        </div>

        {/* BARRA INFERIOR DE COPYRIGHT */}
        <div className="w-full pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-secondary font-medium">
          <span>&copy; {new Date().getFullYear()} FITCORE. Todos los derechos reservados.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-neon transition-colors">Términos de Servicio</a>
            <a href="#" className="hover:text-brand-neon transition-colors">Política de Privacidad</a>
          </div>
        </div>

      </div>
    </footer>
  );
}