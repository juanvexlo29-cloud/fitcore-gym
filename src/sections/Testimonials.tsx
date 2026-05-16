import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ArrowRight, ArrowLeft } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Ashely Paulene',
    role: 'Miembro PRO',
    text: "Joining Fitcore has been one of the best decisions I've made for my health. The trainers are super supportive, the environment is motivating, and I've seen real results in both strength and stamina.",
    rating: 5,
    img: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    id: 2,
    name: 'Marcus Chen',
    role: 'Atleta Elite',
    text: "The equipment here is state-of-the-art. I've trained at many gyms, but the premium feel and expert guidance at Fitcore put it in a league of its own. Highly recommended for serious athletes.",
    rating: 5,
    img: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    id: 3,
    name: 'Sarah Jenkins',
    role: 'Miembro Básico',
    text: "As a beginner, I was intimidated, but the community here is incredibly welcoming. The personalized plans actually work, and I feel more confident and energized every single day.",
    rating: 4,
    img: 'https://randomuser.me/api/portraits/women/68.jpg',
  }
];

const memberAvatars = [
  'https://randomuser.me/api/portraits/men/11.jpg',
  'https://randomuser.me/api/portraits/women/12.jpg',
  'https://randomuser.me/api/portraits/men/13.jpg',
  'https://randomuser.me/api/portraits/women/14.jpg',
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section className="relative w-full bg-background py-24 border-t border-white/5 overflow-hidden">
      
      {/* Marca de agua de fondo para un toque premium */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] font-black text-white/5 tracking-tighter pointer-events-none uppercase">
        SUCCESS
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 flex flex-col lg:flex-row items-center gap-16 lg:gap-8">
        
        {/* COLUMNA IZQUIERDA: Títulos y Stats */}
        <div className="w-full lg:w-2/5 flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.h2 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[1.1] mb-2"
          >
            WHAT <span className="text-brand-neon">OUR MEMBERS</span> <br /> SAY ABOUT US?
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-4 mt-8 bg-surface/50 border border-white/10 py-3 px-6 rounded-full"
          >
            {/* Stack de avatares */}
            <div className="flex -space-x-3">
              {memberAvatars.map((src, idx) => (
                <img 
                  key={idx} 
                  src={src} 
                  alt="Member" 
                  className="w-10 h-10 rounded-full border-2 border-surface object-cover"
                />
              ))}
            </div>
            <div className="flex flex-col text-left">
              <span className="text-white font-bold text-lg leading-none">10K+</span>
              <span className="text-text-secondary text-xs uppercase tracking-wider">Satisfied Customers</span>
            </div>
          </motion.div>
        </div>

        {/* COLUMNA DERECHA: Tarjeta Interactiva de Testimonios */}
        <div className="w-full lg:w-3/5 relative">
          
          {/* Contenedor Glassmorphism */}
          <div className="relative bg-surface/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
            
            {/* Ícono de Comillas Gigante Neón */}
            <Quote className="absolute top-8 right-8 w-16 h-16 text-brand-neon/20 rotate-180 pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col"
              >
                {/* Estrellas */}
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-5 h-5 ${i < testimonials[currentIndex].rating ? 'fill-brand-neon text-brand-neon' : 'fill-white/10 text-white/10'}`} 
                    />
                  ))}
                </div>

                {/* Texto del testimonio */}
                <p className="text-lg md:text-xl text-white font-medium leading-relaxed mb-10 italic">
                  "{testimonials[currentIndex].text}"
                </p>

                {/* Info del usuario y Controles */}
                <div className="flex items-center justify-between w-full mt-auto">
                  
                  {/* Autor */}
                  <div className="flex items-center gap-4">
                    <img 
                      src={testimonials[currentIndex].img} 
                      alt={testimonials[currentIndex].name} 
                      className="w-14 h-14 rounded-full border border-brand-neon/50 object-cover"
                    />
                    <div className="flex flex-col">
                      <h4 className="text-white font-bold text-lg">{testimonials[currentIndex].name}</h4>
                      <p className="text-brand-neon text-xs font-semibold uppercase tracking-widest">{testimonials[currentIndex].role}</p>
                    </div>
                  </div>

                  {/* Botones de Navegación */}
                  <div className="flex gap-3">
                    <button 
                      onClick={prevTestimonial}
                      className="w-12 h-12 rounded-full border border-white/10 bg-surface flex items-center justify-center text-white hover:bg-brand-neon hover:text-background hover:border-brand-neon transition-all duration-300 cursor-pointer"
                    >
                      <ArrowLeft className="w-5 h-5 stroke-2" />
                    </button>
                    <button 
                      onClick={nextTestimonial}
                      className="w-12 h-12 rounded-full border border-white/10 bg-surface flex items-center justify-center text-white hover:bg-brand-neon hover:text-background hover:border-brand-neon transition-all duration-300 cursor-pointer"
                    >
                      <ArrowRight className="w-5 h-5 stroke-2" />
                    </button>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>

            {/* Indicadores de Puntos (Dots) */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentIndex ? 'w-8 bg-brand-neon' : 'w-2 bg-white/20 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}