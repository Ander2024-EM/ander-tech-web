import { motion } from "framer-motion";

const cartItems = [
  { name: "PC Gaming RTX", price: 8500, qty: 1 },
  { name: "Monitor 144Hz", price: 1200, qty: 2 },
];

export default function POSMockup() {
  const total = cartItems.reduce((a, c) => a + c.price * c.qty, 0);

  return (
    <div className="bg-surface-900 border border-white/[0.06] rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_12px_48px_rgba(0,0,0,0.3)]">
      <div className="bg-surface-850 border-b border-white/[0.04] px-4 md:px-5 py-3 flex justify-between items-center">
        <span className="text-[10px] md:text-xs text-cyan-400 font-mono font-bold tracking-wide">PUNTO DE VENTA</span>
        <span className="text-[9px] md:text-[10px] text-surface-600">{new Date().toLocaleDateString("es-GT")}</span>
      </div>
      <div className="p-4 md:p-5">
        <div className="space-y-2 mb-4">
          {cartItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 100, damping: 20 }}
              className="flex justify-between items-center bg-surface-850/50 rounded-xl px-3 py-2.5 border border-white/[0.03]"
            >
              <div>
                <p className="text-xs font-medium text-white/90">{item.name}</p>
                <p className="text-[10px] text-surface-500">Cant: {item.qty}</p>
              </div>
              <span className="text-xs text-cyan-400 font-bold">Q{(item.price * item.qty).toLocaleString()}</span>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-white/[0.06] pt-3 mb-4 space-y-1">
          <div className="flex justify-between text-xs text-surface-500">
            <span>Subtotal</span><span>Q{total.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-xs text-surface-500">
            <span>IVA (12%)</span><span>Q{(total * 0.12).toFixed(0)}</span>
          </div>
          <div className="flex justify-between font-bold text-white pt-1 border-t border-white/[0.04]">
            <span>TOTAL</span><span className="text-cyan-400">Q{(total * 1.12).toFixed(0)}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="bg-surface-850 border border-white/[0.08] text-xs py-2.5 rounded-xl text-surface-300 hover:bg-surface-800 transition-all duration-200 font-medium"
          >
            Efectivo
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="bg-cyan-500/15 border border-cyan-500/25 text-xs py-2.5 rounded-xl text-cyan-400 font-bold hover:bg-cyan-500/20 hover:shadow-[0_0_16px_rgba(6,182,212,0.12)] transition-all duration-200"
          >
            Tarjeta
          </motion.button>
        </div>
      </div>
    </div>
  );
}
