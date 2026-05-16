import { motion } from 'framer-motion';
import { ArrowRight, Play, Users, Dumbbell, ClipboardList, HeartPulse, Trophy } from 'lucide-react';

const features = [
  { icon: Dumbbell, title: 'EXPERT TRAINERS', desc: 'Certified & Experienced' },
  { icon: ClipboardList, title: 'PERSONALIZED PLAN', desc: 'Tailored to Your Goals' },
  { icon: HeartPulse, title: 'MODERN EQUIPMENT', desc: 'High Quality & Safe' },
  { icon: Trophy, title: 'RESULTS DRIVEN', desc: 'Track & Achieve More' },
];

const memberAvatars = [
  'https://randomuser.me/api/portraits/men/11.jpg',
  'https://randomuser.me/api/portraits/men/12.jpg',
  'https://randomuser.me/api/portraits/women/13.jpg',
  'https://randomuser.me/api/portraits/men/14.jpg',
  'https://randomuser.me/api/portraits/women/15.jpg',
];

export default function Hero() {
  return (
    // h-[100dvh] OBLIGA a que mida exactamente tu pantalla. pt-20 (arriba) y pb-6 (abajo) son los márgenes exactos.
    <section className="relative w-full h-[100dvh] bg-background pt-20 pb-6 overflow-hidden box-border">
      
      {/* IMAGEN DE FONDO */}
      <div className="absolute top-0 right-0 w-full lg:w-[60%] h-full z-0">
        <motion.img
          src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2000&auto=format&fit=crop"
          alt="Atleta entrenando"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="w-full h-full object-cover object-center lg:object-[center_top]"
        />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/90 lg:via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent" />
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <div className="max-w-7xl w-full mx-auto px-6 lg:px-12 h-full relative z-10 flex flex-col justify-between">
        
        {/* PARTE SUPERIOR (Texto y botones) */}
        <div className="flex flex-col justify-center flex-1 w-full lg:w-[65%]">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col space-y-3" /* Espacio vertical reducido */
          >
            <h3 className="text-brand-neon font-bold tracking-widest text-xs lg:text-sm uppercase">
              Stronger Everyday
            </h3>

            {/* Texto ajustado para laptops (text-[4rem] xl:text-[4.8rem]) para que NO desborde */}
            <h1 className="text-5xl lg:text-[4rem] xl:text-[4.8rem] font-black leading-[0.95] uppercase tracking-tight text-white">
              Build Your <br /> Best Self
            </h1>

            <p className="text-text-secondary text-sm lg:text-base max-w-sm leading-relaxed pt-1">
              Transform your body, boost your confidence, and live a healthier life with Fitcore Fitness.
            </p>

            {/* BOTONES */}
            <div className="flex flex-wrap gap-3 pt-4">
              <button className="flex items-center gap-2 bg-brand-neon text-background font-extrabold text-xs px-6 py-3.5 rounded-md hover:brightness-110 transition-all duration-300 cursor-pointer">
                GET STARTED
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
              
              <button className="flex items-center gap-2 bg-transparent border border-white/20 text-white font-bold text-xs px-6 py-3.5 rounded-md hover:bg-white/5 transition-all cursor-pointer">
                <Play className="w-3.5 h-3.5 fill-brand-neon text-brand-neon" />
                WATCH VIDEO
              </button>
            </div>
          </motion.div>
        </div>

        {/* PARTE INFERIOR (Íconos) - Forzados hacia arriba para entrar en pantalla */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full lg:w-[70%] mt-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className={`flex flex-col items-start space-y-2 ${index !== 0 ? 'lg:border-l border-white/10 lg:pl-5' : ''}`}
            >
              <feature.icon className="w-7 h-7 text-brand-neon stroke-[1.5]" />
              <div className="flex flex-col">
                <p className="text-[11px] font-bold uppercase tracking-wide text-white">{feature.title}</p>
                <p className="text-[9px] text-text-secondary mt-0.5">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* TARJETA DE MIEMBROS - Acomodada para no cortarse (bottom-6) */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="hidden lg:flex absolute bottom-6 right-6 xl:right-12 z-20"
      >
        <div className="w-64 xl:w-72 p-5 rounded-2xl bg-brand-neon flex flex-col space-y-3 shadow-xl">
          <div className="flex items-center gap-3 text-background">
            <Users className="w-8 h-8 stroke-[1.5]" />
            <div className="flex flex-col">
              <span className="text-3xl font-black tracking-tighter leading-none">5000+</span>
              <span className="text-[10px] font-bold uppercase tracking-widest mt-1">HAPPY MEMBERS</span>
            </div>
          </div>

          <div className="flex items-center -space-x-3">
            {memberAvatars.map((src, index) => (
              <img
                key={index}
                src={src}
                alt="Member"
                className="w-8 h-8 rounded-full border-2 border-brand-neon object-cover"
              />
            ))}
          </div>

          <p className="text-xs font-semibold text-background">
            Join our community today!
          </p>
        </div>
      </motion.div>

    </section>
  );
}