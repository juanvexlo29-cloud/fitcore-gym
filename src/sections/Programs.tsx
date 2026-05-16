import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const programs = [
  {
    id: 1,
    title: 'STRENGTH',
    desc: 'Build muscle and increase power.',
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'HIIT',
    desc: 'Burn fat and improve endurance.',
    img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'YOGA',
    desc: 'Improve flexibility and mental focus.',
    img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'ENDURANCE',
    desc: 'Increase stamina and go further.',
    img: 'https://images.unsplash.com/photo-1552674605-15cff24f36e6?q=80&w=800&auto=format&fit=crop',
  },
];

export default function Programs() {
  return (
    <section className="relative w-full bg-background py-24 border-t border-white/5">
      {/* Contenedor principal con márgenes controlados (Actualizado a max-w-350) */}
      <div className="max-w-350 mx-auto px-6 lg:px-12 flex flex-col xl:flex-row gap-12 lg:gap-8 items-center xl:items-stretch">
        
        {/* COLUMNA IZQUIERDA: Textos y Botón */}
        <div className="w-full xl:w-1/3 flex flex-col justify-center text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-brand-neon font-bold tracking-widest text-sm uppercase mb-4">
              Train Your Way
            </h3>
            
            <h2 className="text-5xl md:text-6xl font-black leading-[0.9] uppercase tracking-tight text-white mb-6">
              Stronger <br /> Every Day
            </h2>
            
            <p className="text-text-secondary text-base lg:text-lg max-w-sm leading-relaxed mb-8">
              Customized programs, expert guidance, and real results. All in one place.
            </p>

            <button className="flex items-center w-fit gap-3 bg-brand-neon text-background font-extrabold text-sm px-8 py-4 rounded-md hover:brightness-110 transition-all duration-300 group">
              EXPLORE PROGRAMS
              <ArrowRight className="w-5 h-5 stroke-[2.5] group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* COLUMNA DERECHA: Grid de Tarjetas Verticales */}
        <div className="w-full xl:w-2/3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {programs.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              // Alturas actualizadas con clases canónicas
              className="relative h-112.5 lg:h-137.5 bg-surface rounded-lg overflow-hidden group cursor-pointer"
            >
              {/* Imagen de fondo con zoom al pasar el mouse */}
              <img
                src={program.img}
                alt={program.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              />
              
              {/* Gradiente oscuro en la parte inferior para que resalte el texto */}
              <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent pointer-events-none" />

              {/* Contenido de la tarjeta */}
              <div className="absolute bottom-0 left-0 w-full p-6 flex flex-col">
                {/* Línea decorativa neón */}
                <div className="w-8 h-1 bg-brand-neon mb-4 transition-all duration-300 group-hover:w-16" />
                
                <h4 className="text-2xl font-bold uppercase text-white tracking-wide mb-2">
                  {program.title}
                </h4>
                
                <p className="text-sm text-text-secondary leading-snug">
                  {program.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}