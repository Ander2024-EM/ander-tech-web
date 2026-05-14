import { motion } from "framer-motion";
import { MessageCircle, Layout, Code2, Zap, ShieldCheck } from "lucide-react";

const iconMap = { MessageCircle, Layout, Code2, Zap, ShieldCheck };

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 20 } }
};

const lineVariants = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] } }
};

export default function ProcessSection() {
  const processData = [
    { step: "01", title: "Consulta Inicial", desc: "Analizamos tus necesidades, presupuesto y objetivos en una reunión sin costo.", icon: "MessageCircle" },
    { step: "02", title: "Propuesta", desc: "Diseñamos una solución personalizada con especificaciones exactas y cotización detallada.", icon: "Layout" },
    { step: "03", title: "Desarrollo", desc: "Ensamblamos, programamos o configuramos tu solución con estándares premium.", icon: "Code2" },
    { step: "04", title: "Implementación", desc: "Entregamos, instalamos y capacitamos a tu equipo para uso inmediato.", icon: "Zap" },
    { step: "05", title: "Soporte Continuo", desc: "Mantenimiento preventivo, actualizaciones y soporte técnico garantizado.", icon: "ShieldCheck" },
  ];

  return (
    <section className="relative py-24 md:py-32 border-t border-white/[0.04] bg-surface-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/8 border border-cyan-500/15 text-cyan-300 text-xs font-medium tracking-wide uppercase mb-6">
            Nuestro Proceso
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight">
            Cómo<span className="text-cyan-400"> trabajamos</span>
          </h2>
          <p className="text-surface-400 text-base md:text-lg mt-4 max-w-xl mx-auto leading-relaxed">
            Un proceso claro y transparente desde el primer contacto hasta la entrega final.
          </p>
        </motion.div>

        <motion.div
          className="relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div
            className="absolute left-[50%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-cyan-500/15 to-transparent hidden lg:block"
            variants={lineVariants}
          />

          <div className="space-y-10 lg:space-y-16">
            {processData.map((step, i) => {
              const IconComp = iconMap[step.icon];
              return (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className={`flex items-center gap-6 lg:gap-12 ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
                >
                  <div className={`flex-1 bg-surface-850 border border-white/[0.06] rounded-2xl lg:rounded-3xl p-6 md:p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_4px_24px_rgba(0,0,0,0.3)] hover:border-white/[0.10] hover:shadow-[0_0_0_1px_rgba(6,182,212,0.1),0_8px_40px_rgba(0,0,0,0.4)] transition-all duration-500 ${i % 2 === 1 ? "lg:text-right" : ""}`}>
                    <div className={`flex items-center gap-4 mb-4 ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                      <div className="w-11 h-11 rounded-xl bg-cyan-500/8 border border-cyan-500/15 flex items-center justify-center flex-shrink-0">
                        <IconComp className="text-cyan-400" size={22} />
                      </div>
                      <span className="text-5xl lg:text-6xl font-black text-white/[0.03] select-none">{step.step}</span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-surface-400 text-sm md:text-base leading-relaxed">{step.desc}</p>
                  </div>
                  <div className="hidden lg:flex w-11 h-11 rounded-full bg-surface-850 border border-white/[0.08] items-center justify-center flex-shrink-0 z-10 shadow-lg">
                    <span className="text-cyan-400 font-bold text-xs">{step.step}</span>
                  </div>
                  <div className="flex-1 hidden lg:block" />
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
