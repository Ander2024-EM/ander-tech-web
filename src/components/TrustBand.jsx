import { motion } from "framer-motion";
import { ShieldCheck, Clock, CheckCircle, Zap } from "lucide-react";

const trustItems = [
  { icon: ShieldCheck, title: "Garantía 1 Año", sub: "En mano de obra" },
  { icon: Clock, title: "Soporte 24/7", sub: "Asistencia inmediata" },
  { icon: CheckCircle, title: "Calidad Premium", sub: "Componentes certificados" },
  { icon: Zap, title: "Entrega Rápida", sub: "24–72 horas hábiles" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 20 } }
};

export default function TrustBand() {
  return (
    <section className="py-14 md:py-16 border-y border-white/[0.04] bg-surface-900/30">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {trustItems.map((t, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="text-center group"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-cyan-500/[0.06] border border-cyan-500/10 flex items-center justify-center mx-auto mb-4 group-hover:border-cyan-500/25 group-hover:bg-cyan-500/[0.10] transition-all duration-300">
                <t.icon className="text-cyan-400" size={24} />
              </div>
              <h4 className="font-bold text-sm md:text-base text-white/90">{t.title}</h4>
              <p className="text-surface-500 text-xs md:text-sm mt-1">{t.sub}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
