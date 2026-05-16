import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'BASIC',
    price: '29',
    period: '/mes',
    description: 'Perfecto para empezar tu viaje fitness.',
    features: ['Acceso al gimnasio 24/7', 'Equipamiento estándar', 'Acceso a vestidores', 'App de Fitcore básica'],
    isPopular: false,
  },
  {
    name: 'PRO',
    price: '59',
    period: '/mes',
    description: 'Resultados máximos con guía profesional.',
    features: ['Todo lo del plan Basic', '1 clase privada al mes', 'Plan de dieta mensual', 'Acceso a Sauna y Spa'],
    isPopular: true,
  },
  {
    name: 'ELITE',
    price: '89',
    period: '/mes',
    description: 'La experiencia VIP completa de Fitcore.',
    features: ['Todo lo del plan Pro', 'Entrenador personal ilimitado', 'Masajes de recuperación', 'Pases de invitado ilimitados'],
    isPopular: false,
  },
];

export default function Pricing() {
  return (
    <section className="relative w-full bg-background py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* ENCABEZADO DE LA SECCIÓN */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-brand-neon font-bold tracking-widest text-sm uppercase mb-4"
          >
            Membresías
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black uppercase tracking-tight text-white mb-6"
          >
            Elige tu camino a la <br className="hidden md:block" /> grandeza
          </motion.h2>
        </div>

        {/* GRID DE TARJETAS DE PRECIOS */}
        {/* En móvil es grid-cols-1 (apiladas), en pantallas grandes grid-cols-3 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              // Si es el plan popular, lo hacemos más grande y con fondo neón
              className={`relative p-8 rounded-3xl flex flex-col h-full ${
                plan.isPopular
                  ? 'bg-brand-neon text-background shadow-[0_0_40px_rgba(204,255,0,0.15)] lg:scale-105 z-10'
                  : 'bg-surface border border-white/10 text-white'
              }`}
            >
              {/* Etiqueta de "Más Popular" */}
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-background text-brand-neon border border-brand-neon/30 text-xs font-black uppercase tracking-wider py-1.5 px-4 rounded-full">
                  Más Popular
                </div>
              )}

              <div className="mb-8">
                <h4 className={`text-xl font-black uppercase tracking-wide mb-2 ${plan.isPopular ? 'text-background' : 'text-white'}`}>
                  {plan.name}
                </h4>
                <p className={`text-sm ${plan.isPopular ? 'text-background/80' : 'text-text-secondary'}`}>
                  {plan.description}
                </p>
              </div>

              <div className="mb-8 flex items-end gap-1">
                <span className="text-5xl font-black tracking-tighter leading-none">${plan.price}</span>
                <span className={`font-semibold mb-1 ${plan.isPopular ? 'text-background/70' : 'text-text-secondary'}`}>
                  {plan.period}
                </span>
              </div>

              {/* LISTA DE BENEFICIOS */}
              <ul className="flex flex-col space-y-4 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 shrink-0 stroke-[2.5] ${plan.isPopular ? 'text-background' : 'text-brand-neon'}`} />
                    <span className={`text-sm font-medium ${plan.isPopular ? 'text-background' : 'text-text-secondary'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* BOTÓN CTA */}
              <button
                className={`w-full py-4 rounded-xl font-bold uppercase tracking-wide transition-all duration-300 cursor-pointer ${
                  plan.isPopular
                    ? 'bg-background text-brand-neon hover:bg-background/90'
                    : 'bg-white/5 hover:bg-brand-neon hover:text-background text-white'
                }`}
              >
                Elegir Plan
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}