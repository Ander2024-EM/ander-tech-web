import { motion } from "framer-motion";
import { Monitor, Code2, ShieldCheck, CheckCircle } from "lucide-react";

const iconMap = { Monitor, Code2, ShieldCheck };

const services = [
  {
    Icon: "Monitor",
    title: "PCs Personalizadas",
    desc: "Computadoras gamer, empresariales y profesionales ensambladas a medida con los mejores componentes del mercado.",
    features: ["Ensamblado profesional", "Pruebas de estrés", "Garantía 1 año", "Soporte técnico"]
  },
  {
    Icon: "Code2",
    title: "Software Empresarial",
    desc: "Sistemas administrativos, POS, ERP, CRM y automatización de procesos para llevar tu empresa al siguiente nivel.",
    features: ["Desarrollo a medida", "Capacitación incluida", "Soporte continuo", "Actualizaciones"]
  },
  {
    Icon: "ShieldCheck",
    title: "Soporte Técnico",
    desc: "Mantenimiento preventivo y correctivo, optimización de sistemas, recuperación de datos y consultoría tecnológica.",
    features: ["Servicio a domicilio", "Diagnóstico gratuito", "Limpieza interna", "Optimización OS"]
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 70, damping: 18 } }
};

export default function ServicesSection() {
  return (
    <section id="servicios" className="relative py-24 md:py-32 border-t border-white/[0.04] bg-surface-950">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/8 border border-cyan-500/15 text-cyan-300 text-xs font-medium tracking-wide uppercase mb-6">
            Servicios Premium
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight">
            Soluciones<span className="text-cyan-400"> Tecnológicas</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid lg:grid-cols-3 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((s, i) => {
            const IconComp = iconMap[s.Icon];
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                className="group relative overflow-hidden bg-surface-850 border border-white/[0.06] rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_4px_24px_rgba(0,0,0,0.25)] hover:shadow-[0_0_0_1px_rgba(6,182,212,0.1),0_12px_48px_rgba(0,0,0,0.4)] transition-all duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-cyan-500/[0.06] border border-cyan-500/15 flex items-center justify-center mb-6 group-hover:bg-cyan-500/[0.10] group-hover:border-cyan-500/25 transition-all duration-300">
                    <IconComp className="text-cyan-400" size={30} />
                  </div>
                  <h3 className="text-xl md:text-2xl font-black text-white mb-3">{s.title}</h3>
                  <p className="text-surface-400 text-sm md:text-base leading-relaxed mb-6">{s.desc}</p>
                  <ul className="space-y-2.5">
                    {s.features.map((f, fi) => (
                      <li key={fi} className="flex items-center gap-2.5 text-sm text-surface-300">
                        <CheckCircle size={14} className="text-cyan-400/70 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
