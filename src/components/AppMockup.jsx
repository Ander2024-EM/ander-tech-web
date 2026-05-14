import { motion } from "framer-motion";
import { Monitor, BarChart2, Users, Smartphone } from "lucide-react";

export default function AppMockup() {
  return (
    <div className="w-48 md:w-52 mx-auto bg-surface-900 border-2 border-white/[0.12] rounded-[28px] md:rounded-[35px] overflow-hidden shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_20px_60px_rgba(0,0,0,0.4),0_0_40px_rgba(168,85,247,0.08)] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 md:w-24 h-5 md:h-6 bg-black rounded-b-2xl z-10" />
      <div className="pt-7 md:pt-8 pb-3 md:pb-4 px-3 md:px-4 min-h-[350px] md:min-h-[380px]">
        <p className="text-[9px] text-surface-500 mb-0.5">Bienvenido</p>
        <p className="text-xs md:text-sm font-bold text-white mb-3 md:mb-4">Ander Tech App</p>

        <div className="grid grid-cols-2 gap-1.5 md:gap-2 mb-3 md:mb-4">
          {[
            { label: "Activos", value: "12", color: "text-green-400" },
            { label: "Pendientes", value: "3", color: "text-yellow-400" },
          ].map((s, i) => (
            <div key={i} className="bg-surface-850 rounded-xl p-2 md:p-2.5 border border-white/[0.03]">
              <p className="text-[8px] text-surface-500">{s.label}</p>
              <p className={`text-lg md:text-xl font-black ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-surface-850/50 rounded-xl p-2.5 md:p-3 mb-2.5 md:mb-3 border border-white/[0.03]">
          <p className="text-[8px] text-surface-500 mb-1.5 md:mb-2">Ventas semana</p>
          <div className="flex items-end gap-1 h-10 md:h-12">
            {[40, 65, 50, 80, 60, 90, 75].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: i * 0.05, type: "spring", stiffness: 100, damping: 20 }}
                className="flex-1 rounded-sm bg-cyan-500/30"
              />
            ))}
          </div>
        </div>

        {[
          { msg: "Nuevo ticket #52", time: "2m" },
          { msg: "Pago confirmado", time: "15m" },
        ].map((n, i) => (
          <div key={i} className="flex justify-between items-center bg-surface-850/50 rounded-xl px-2.5 md:px-3 py-2 mb-1.5 md:mb-2 border border-white/[0.03]">
            <p className="text-[9px] md:text-[10px] text-surface-300">{n.msg}</p>
            <p className="text-[8px] text-surface-600">{n.time}</p>
          </div>
        ))}

        <div className="flex justify-around mt-3 md:mt-4 pt-2.5 md:pt-3 border-t border-white/[0.04]">
          {[Monitor, BarChart2, Users, Smartphone].map((Icon, i) => (
            <div key={i} className={`flex flex-col items-center gap-1 ${i === 0 ? "text-cyan-400" : "text-surface-600"}`}>
              <Icon size={13} />
              <div className={`w-1 h-1 rounded-full ${i === 0 ? "bg-cyan-400" : "bg-transparent"}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
