import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
};

const stagger = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "-80px" },
  transition: { staggerChildren: 0.12 }
};

const cardVariants = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { type: "spring", stiffness: 70, damping: 18 }
};

export default function AboutSection() {
  return (
    <section id="nosotros" className="relative py-24 md:py-32 bg-surface-900/30">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <motion.div {...fadeInUp}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/8 border border-cyan-500/15 text-cyan-300 text-xs font-medium tracking-wide uppercase mb-6">
            Sobre Nosotros
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight tracking-tight">
            Innovación<span className="text-cyan-400"> tecnológica</span>
          </h2>
          <p className="text-surface-400 text-base md:text-lg leading-relaxed mt-6 md:mt-8">
            Ander Tech nace como un emprendimiento enfocado en soluciones tecnológicas modernas, combinando hardware de alta gama, desarrollo de software empresarial y soporte técnico profesional. Nacidos en Flores Costa Cuca, llevamos tecnología premium al occidente de Guatemala.
          </p>
          <motion.div
            className="flex gap-6 md:gap-8 mt-8"
            variants={stagger}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {[{ n: "2024", l: "Año fundación" }, { n: "98%", l: "Satisfacción" }, { n: "0", l: "Quejas abiertas" }].map((s, i) => (
              <motion.div
                key={i}
                variants={cardVariants}
                className="border-l-2 border-cyan-500/40 pl-4"
              >
                <h4 className="text-2xl md:text-3xl font-black text-cyan-400">{s.n}</h4>
                <p className="text-surface-500 text-xs md:text-sm mt-1">{s.l}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="space-y-5 md:space-y-6"
        >
          {[
            { title: "Misión", text: "Brindar soluciones tecnológicas innovadoras mediante computadoras personalizadas, mantenimiento y software empresarial que impulsen el crecimiento de nuestros clientes." },
            { title: "Visión", text: "Convertirnos en la empresa tecnológica de referencia en el occidente de Guatemala, reconocida por innovación, calidad y compromiso con el cliente." },
            { title: "Valores", text: "Honestidad, excelencia técnica, innovación constante y atención al cliente como pilar fundamental de cada proyecto." },
          ].map((c, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="bg-surface-850 border border-white/[0.06] rounded-2xl p-6 md:p-7 shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_4px_20px_rgba(0,0,0,0.2)] hover:border-white/[0.10] hover:shadow-[0_0_0_1px_rgba(6,182,212,0.08),0_8px_30px_rgba(0,0,0,0.3)] transition-all duration-500"
            >
              <h3 className="text-lg md:text-xl font-bold text-white mb-2">{c.title}</h3>
              <p className="text-surface-400 text-sm md:text-base leading-relaxed">{c.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
