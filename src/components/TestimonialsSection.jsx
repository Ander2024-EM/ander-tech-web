import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "../constants/data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 70, damping: 18 } }
};

export default function TestimonialsSection() {
  return (
    <section className="relative py-24 md:py-32 border-t border-white/[0.04] bg-surface-950">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/8 border border-cyan-500/15 text-cyan-300 text-xs font-medium tracking-wide uppercase mb-6">
            Testimonios
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight">
            Lo que dicen<span className="text-cyan-400"> nuestros clientes</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="bg-surface-850 border border-white/[0.06] rounded-2xl p-6 md:p-7 shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_4px_16px_rgba(0,0,0,0.2)] hover:shadow-[0_0_0_1px_rgba(6,182,212,0.08),0_8px_32px_rgba(0,0,0,0.3)] hover:border-cyan-500/10 transition-all duration-500"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.stars }).map((_, si) => (
                  <Star key={si} size={13} className="text-yellow-400/80" fill="currentColor" />
                ))}
              </div>
              <p className="text-surface-300 leading-relaxed mb-6 text-sm md:text-base">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-black font-bold text-[10px] md:text-xs flex-shrink-0 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
                  {t.initials}
                </div>
                <div>
                  <p className="font-bold text-sm text-white/90">{t.name}</p>
                  <p className="text-surface-500 text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
