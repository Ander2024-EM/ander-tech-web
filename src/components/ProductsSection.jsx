import { motion } from "framer-motion";
import { PRODUCTS } from "../constants/data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 70, damping: 18 } }
};

export default function ProductsSection({ onSelectProduct }) {
  return (
    <section id="productos" className="relative py-24 md:py-32 border-t border-white/[0.04] bg-surface-900/30">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/8 border border-cyan-500/15 text-cyan-300 text-xs font-medium tracking-wide uppercase mb-6">
            Productos Premium
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight">
            Tecnología<span className="text-cyan-400"> de Alto Nivel</span>
          </h2>
          <p className="text-surface-400 text-base md:text-lg mt-3 md:mt-4">
            Haz click en cualquier producto para ver detalles completos
          </p>
        </motion.div>

        <motion.div
          className="grid lg:grid-cols-2 gap-6 md:gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              onClick={() => onSelectProduct(product)}
              className={`group relative overflow-hidden rounded-2xl md:rounded-[40px] p-6 md:p-10 cursor-pointer border shadow-[0_0_0_1px_rgba(255,255,255,0.03)] ${
                product.featured
                  ? "bg-gradient-to-br from-cyan-500 to-blue-600 text-black shadow-[0_0_0_1px_rgba(6,182,212,0.1),0_20px_60px_rgba(6,182,212,0.2)] hover:shadow-[0_0_0_1px_rgba(6,182,212,0.2),0_32px_80px_rgba(6,182,212,0.3)]"
                  : "bg-surface-850 border-white/[0.06] hover:border-cyan-500/15 shadow-[0_4px_24px_rgba(0,0,0,0.25)] hover:shadow-[0_0_0_1px_rgba(6,182,212,0.08),0_12px_48px_rgba(0,0,0,0.4)]"
              } transition-all duration-500`}
            >
              <div className={`absolute top-4 md:top-6 right-4 md:right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0 ${
                product.featured ? "bg-black/10 border-black/20 text-black" : "bg-white/[0.06] border-white/10 text-white"
              } backdrop-blur-xl border rounded-full px-3 md:px-4 py-1.5 md:py-2 font-bold text-[10px] md:text-xs`}>
                Ver detalles →
              </div>
              <motion.img
                src={product.image}
                alt={product.title}
                className="w-full h-[200px] md:h-[280px] object-contain drop-shadow-[0_0_40px_rgba(0,255,255,0.15)] group-hover:drop-shadow-[0_0_60px_rgba(0,255,255,0.25)] transition-all duration-500"
                whileHover={{ scale: 1.06 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
              />
              <div className="mt-6 md:mt-8">
                <div className="flex justify-between items-center mb-2 md:mb-3">
                  <h3 className="text-2xl md:text-3xl font-black">{product.title}</h3>
                  <span className={`font-bold text-lg md:text-xl ${product.featured ? "text-black/80" : "text-cyan-400"}`}>{product.price}</span>
                </div>
                <p className={`text-sm md:text-base leading-relaxed mb-3 md:mb-4 ${product.featured ? "text-black/70" : "text-surface-400"}`}>{product.desc}</p>
                <div className="flex flex-wrap gap-1.5 md:gap-2">
                  {product.specs.map((spec, idx) => (
                    <span
                      key={idx}
                      className={`px-2.5 md:px-3 py-1 md:py-1.5 rounded-full text-[10px] md:text-xs font-medium ${
                        product.featured
                          ? "bg-black/10 text-black/80"
                          : "bg-white/[0.04] border border-white/[0.08] text-surface-300"
                      }`}
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
