import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <section className="relative w-full py-24 lg:py-32 flex items-center justify-center overflow-hidden border-t border-white/5">
      
      {/* IMAGEN DE FONDO Y OVERLAY OSCURO */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop"
          alt="Battle ropes workout"
          className="w-full h-full object-cover grayscale" // grayscale nativo para el efecto blanco y negro
        />
        {/* Capa oscura para asegurar que el texto blanco sea 100% legible */}
        <div className="absolute inset-0 bg-background/85" /> 
      </div>

      {/* CONTENIDO PRINCIPAL CENTRADO */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs md:text-sm font-bold uppercase tracking-widest text-text-secondary mb-4"
        >
          Join Our Membership
        </motion.span>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-black uppercase text-white tracking-tight leading-tight mb-6"
        >
          Let's Start <span className="text-brand-neon">Your Body Goal</span> With Us
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-text-secondary text-sm md:text-base leading-relaxed max-w-2xl mb-10"
        >
          Join our gym today for expert guidance, top-notch equipment, and a supportive community ready to help you crush your fitness goals. Whether you're just starting out or levelling up, we've got flexible plans and results-driven programs tailored for you.
        </motion.p>
        
        <motion.button 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          // Usamos rounded-full para imitar exactamente la forma de píldora de tu imagen
          className="bg-brand-neon text-background font-extrabold uppercase text-sm px-10 py-4 rounded-full hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] hover:scale-105 transition-all duration-300 cursor-pointer"
        >
          Sign up Now
        </motion.button>

      </div>
    </section>
  );
}