import { motion } from "framer-motion";
import { CLIENTS } from "../constants/data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const clientVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 18 } }
};

export default function ClientsSection() {
  return (
    <section className="relative py-16 md:py-20 border-t border-white/[0.04] bg-surface-950">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10 md:mb-12"
        >
          <p className="text-surface-500 text-xs md:text-sm uppercase tracking-[0.15em] font-medium mb-3">
            Empresas que confían en nosotros
          </p>
          <div className="flex items-center justify-center gap-4">
            <div className="h-[1px] w-8 md:w-12 bg-white/[0.06]" />
            <span className="text-surface-600 text-[10px] md:text-xs uppercase tracking-[0.2em]">Clientes</span>
            <div className="h-[1px] w-8 md:w-12 bg-white/[0.06]" />
          </div>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-3 md:gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {CLIENTS.map((client, i) => (
            <motion.div
              key={i}
              variants={clientVariants}
              className="group flex items-center gap-3 px-4 md:px-5 py-3 md:py-3.5 rounded-xl bg-surface-900 border border-white/[0.04] hover:border-cyan-500/20 hover:bg-cyan-500/[0.03] transition-all duration-300 cursor-default"
            >
              <div className="w-8 h-8 md:w-9 md:h-9 rounded-lg bg-surface-800 group-hover:bg-cyan-500/10 flex items-center justify-center transition-colors duration-300">
                <span className="text-[11px] md:text-xs font-bold text-surface-500 group-hover:text-cyan-400 transition-colors duration-300">
                  {client.initials}
                </span>
              </div>
              <div className="text-left">
                <p className="text-xs md:text-sm font-medium text-surface-400 group-hover:text-white transition-colors duration-300 leading-tight">
                  {client.name}
                </p>
                <p className="text-[10px] text-surface-600 group-hover:text-surface-500 transition-colors duration-300">
                  {client.industry}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
