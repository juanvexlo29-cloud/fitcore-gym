import { motion } from 'framer-motion';

// --- Íconos SVG personalizados (Reemplazando lucide-react para redes sociales) ---
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

// --- Datos de entrenadores ---
const trainers = [
  {
    name: 'Mike Ross',
    role: 'Fitness Coach',
    img: 'https://images.unsplash.com/photo-1567598508481-65985588e295?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Steven Harvey',
    role: 'Bodybuilding Coach',
    img: 'https://images.unsplash.com/photo-1583465583223-7fa25032a931?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Donna Paulens',
    role: 'HIIT Coach',
    img: 'https://images.unsplash.com/photo-1609899517236-77a7d5b271d4?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Jessica Williams',
    role: 'Fitness Coach',
    img: 'https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?q=80&w=800&auto=format&fit=crop',
  }
];

export default function OurTeam() {
  return (
    <section className="relative w-full bg-background pt-24 border-t border-white/5 overflow-hidden flex flex-col">
      
      {/* CONTENEDOR PRINCIPAL */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
        
        {/* ENCABEZADO */}
        <div className="max-w-2xl mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white mb-4"
          >
            OUR TRAINERS
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-text-secondary text-sm md:text-base leading-relaxed"
          >
            Expert, friendly, and dedicated - our trainers are here to guide, motivate, and support you every step of the way.
          </motion.p>
        </div>

        {/* GRID DE ENTRENADORES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="flex flex-col group"
            >
              <div className="w-full h-96 xl:h-112 overflow-hidden mb-6 bg-surface rounded-sm">
                <img
                  src={trainer.img}
                  alt={trainer.name}
                  className="w-full h-full object-cover object-center grayscale-50 group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col items-center text-center space-y-1">
                <h4 className="text-white font-bold text-lg tracking-wide">
                  {trainer.name}
                </h4>
                <p className="text-text-secondary text-xs">
                  {trainer.role}
                </p>
                
                {/* SOLUCIÓN ADVERTENCIAS: Cambiado a stroke-2 */}
                <div className="flex items-center gap-4 pt-3">
                  <TwitterIcon className="w-5 h-5 text-brand-neon hover:text-white transition-colors cursor-pointer stroke-2" />
                  <FacebookIcon className="w-5 h-5 text-brand-neon hover:text-white transition-colors cursor-pointer stroke-2" />
                  <InstagramIcon className="w-5 h-5 text-brand-neon hover:text-white transition-colors cursor-pointer stroke-2" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* BARRA DE INSTAGRAM INFERIOR */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full bg-brand-neon mt-24 py-6 flex justify-center items-center gap-3 cursor-pointer hover:bg-white transition-colors duration-300 group"
      >
        {/* SOLUCIÓN ADVERTENCIAS: Cambiado a stroke-2 */}
        <InstagramIcon className="w-6 h-6 text-background group-hover:text-black stroke-2" />
        <span className="text-background group-hover:text-black font-black uppercase tracking-wider text-sm">
          FOLLOW US INSTAGRAM
        </span>
      </motion.div>

    </section>
  );
}