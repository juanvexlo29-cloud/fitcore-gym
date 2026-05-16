import { motion } from 'framer-motion';

const skills = [
  { name: 'Fitness Training', percentage: 94 },
  { name: 'Cardio Training', percentage: 82 },
  { name: 'Body Building', percentage: 88 },
];

export default function Trainers() {
  return (
    <section className="relative w-full bg-background py-24 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

        {/* COLUMNA IZQUIERDA: Imagen y elementos decorativos */}
        <div className="relative w-full h-full">
          {/* Línea vertical sutil a la izquierda */}
          <div className="absolute -left-4 md:-left-8 top-0 bottom-0 w-px bg-brand-neon/30 hidden sm:block" />
          
          {/* Figura geométrica sesgada (trapezoide) superpuesta */}
          {/* ADVERTENCIA CORREGIDA: skew-x-[-25deg] en lugar de -skew-x-[25deg] */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="absolute -left-6 top-10 w-24 h-8 bg-brand-neon skew-x-[-25deg] z-20 shadow-[0_0_20px_rgba(204,255,0,0.4)]"
          />

          {/* Contenedor de la Imagen */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative z-10 w-full"
          >
            {/* ADVERTENCIAS CORREGIDAS: h-100, lg:h-137.5 y grayscale-50 */}
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop"
              alt="Trainers working out"
              className="w-full h-100 lg:h-137.5 object-cover object-center rounded-sm grayscale-50 hover:grayscale-0 transition-all duration-700" 
            />
            {/* Overlay sutil para oscurecer la imagen y que no rompa la estética dark */}
            <div className="absolute inset-0 bg-background/20 pointer-events-none" />
          </motion.div>
        </div>

        {/* COLUMNA DERECHA: Textos y Barras de Progreso */}
        <div className="flex flex-col space-y-10">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col space-y-4"
          >
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-white leading-[1.1]">
              Get Stronger and Fitter With Our <br className="hidden xl:block" /> Experienced Trainers
            </h2>
            <p className="text-text-secondary text-base lg:text-lg leading-relaxed max-w-lg mt-2">
              Build strength and confidence with support from our expert trainers, dedicated to your success.
            </p>
          </motion.div>

          {/* BARRAS DE PROGRESO */}
          <div className="flex flex-col space-y-8 w-full">
            {skills.map((skill, index) => (
              <div key={skill.name} className="flex flex-col space-y-3">
                <div className="flex justify-between items-end text-sm lg:text-base font-bold tracking-wide text-white uppercase italic">
                  <span>{skill.name}</span>
                  <span className="text-brand-neon">{skill.percentage}%</span>
                </div>
                
                {/* Fondo de la barra */}
                <div className="w-full h-2.5 bg-white/20 rounded-none overflow-hidden">
                  {/* Llenado de la barra */}
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 1.2, delay: 0.2 + index * 0.15, ease: "easeOut" }}
                    className="h-full bg-brand-neon"
                  />
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}