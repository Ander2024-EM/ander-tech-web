import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle } from "lucide-react";
import { CONTACT_INFO } from "../constants/data";

export default function ProductModal({ product, onClose }) {
  if (!product) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[150] flex items-center justify-center px-4"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-xl" />
        <motion.div
          initial={{ scale: 0.92, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.92, y: 30, opacity: 0 }}
          transition={{ type: "spring", stiffness: 250, damping: 25 }}
          onClick={e => e.stopPropagation()}
          className="relative bg-surface-900 border border-white/[0.08] rounded-3xl md:rounded-[40px] p-6 md:p-10 max-w-lg md:max-w-xl w-full shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_32px_80px_rgba(0,0,0,0.5)] overflow-y-auto max-h-[90vh]"
        >
          <motion.button
            onClick={onClose}
            whileHover={{ scale: 1.1, rotate: 90 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="absolute top-5 md:top-6 right-5 md:right-6 w-8 h-8 rounded-xl bg-surface-850 border border-white/[0.06] flex items-center justify-center text-surface-400 hover:text-white hover:border-white/10 transition-all duration-200"
          >
            <X size={16} />
          </motion.button>

          <motion.img
            src={product.image}
            alt={product.title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="w-full h-44 md:h-56 object-contain mb-5 md:mb-6 drop-shadow-[0_0_40px_rgba(0,255,255,0.15)]"
          />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex justify-between items-start mb-2 md:mb-3">
              <h3 className="text-2xl md:text-3xl font-black text-white">{product.title}</h3>
              <span className="text-xl md:text-2xl font-bold text-cyan-400 ml-4">{product.price}</span>
            </div>
            <p className="text-surface-400 mb-5 md:mb-6 text-sm md:text-base leading-relaxed">{product.desc}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-1.5 md:gap-2 mb-6 md:mb-8"
          >
            {product.specs.map((s, i) => (
              <span key={i} className="px-3 py-1.5 rounded-full text-xs bg-cyan-500/[0.08] border border-cyan-500/15 text-cyan-300/90 font-medium">
                {s}
              </span>
            ))}
          </motion.div>

          <motion.a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center gap-3 w-full py-3.5 md:py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold transition-all duration-300 shadow-[0_0_24px_rgba(6,182,212,0.25)] hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] text-sm md:text-base"
          >
            <MessageCircle size={18} /> Consultar por WhatsApp
          </motion.a>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
