import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart2, Monitor, Users, Database, ShieldCheck, Smartphone } from "lucide-react";

const sidebarIcons = [BarChart2, Monitor, Users, Database, ShieldCheck, Smartphone];

const statsData = [
  { label: "Ventas hoy", value: "Q12,480", up: true, pct: "+8.2%" },
  { label: "Clientes activos", value: "248", up: true, pct: "+12%" },
  { label: "Tickets abiertos", value: "7", up: false, pct: "-3" },
  { label: "Ingresos mes", value: "Q84,200", up: true, pct: "+22%" },
];

const activityData = [
  { action: "Venta PC Gamer", time: "hace 2min", color: "text-green-400" },
  { action: "Nuevo cliente", time: "hace 5min", color: "text-cyan-400" },
  { action: "Ticket #48 cerrado", time: "hace 12min", color: "text-yellow-400" },
  { action: "Pago Q8,500", time: "hace 20min", color: "text-green-400" },
  { action: "Mantenimiento PC", time: "hace 1h", color: "text-blue-400" },
];

const bars = [65, 80, 45, 90, 70, 55, 85, 95, 60, 75, 88, 72];
const months = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

export default function DashboardMockup() {
  const [activeTab, setActiveTab] = useState("ventas");

  return (
    <div className="bg-surface-900 border border-white/[0.06] rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_12px_48px_rgba(0,0,0,0.3)]">
      <div className="bg-surface-850 border-b border-white/[0.04] px-4 md:px-5 py-3 flex items-center gap-2.5">
        <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-red-500/50" />
        <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-yellow-500/50" />
        <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-green-500/50" />
        <span className="ml-2 md:ml-3 text-[10px] md:text-xs text-surface-500 font-mono">andertech-admin.app</span>
      </div>

      <div className="flex flex-col md:flex-row">
        <div className="hidden md:flex w-14 bg-surface-950/50 border-r border-white/[0.04] flex-col items-center py-5 gap-5">
          {sidebarIcons.map((Icon, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1 }}
              className={`w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer transition-all duration-200 ${i === 0 ? "bg-cyan-500/15 text-cyan-400" : "text-surface-600 hover:text-surface-400 hover:bg-white/[0.03]"}`}
            >
              <Icon size={16} />
            </motion.div>
          ))}
        </div>

        <div className="flex-1 p-4 md:p-5 overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 mb-4 md:mb-5">
            {statsData.map((s, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -3 }}
                className="bg-surface-850/50 border border-white/[0.05] rounded-xl p-2.5 md:p-3 transition-colors"
              >
                <p className="text-[9px] md:text-[10px] text-surface-500 mb-0.5">{s.label}</p>
                <p className="text-xs md:text-sm font-bold text-white">{s.value}</p>
                <p className={`text-[9px] md:text-[10px] mt-0.5 ${s.up ? "text-green-400/80" : "text-red-400/80"}`}>{s.pct}</p>
              </motion.div>
            ))}
          </div>

          <div className="flex gap-1.5 md:gap-2 mb-3 md:mb-4">
            {["ventas", "productos", "clientes"].map(t => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className={`text-[9px] md:text-[10px] px-2.5 md:px-3 py-1.5 rounded-lg capitalize transition-all duration-200 ${
                  activeTab === t
                    ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/25 shadow-[0_0_12px_rgba(6,182,212,0.08)]"
                    : "text-surface-600 hover:text-surface-400"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="bg-surface-850/30 border border-white/[0.04] rounded-xl p-3 md:p-4">
            <p className="text-[9px] md:text-[10px] text-surface-500 mb-2.5 md:mb-3">Rendimiento mensual 2026</p>
            <div className="flex items-end gap-1 md:gap-1.5 h-20 md:h-24">
              {bars.map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    whileHover={{ scaleY: 1.05, filter: "brightness(1.3)" }}
                    transition={{ delay: i * 0.04, type: "spring", stiffness: 100, damping: 20 }}
                    className="w-full rounded-sm cursor-pointer"
                    style={{ background: `rgba(6,182,212,${0.2 + h / 250})` }}
                  />
                  <span className="text-[6px] md:text-[8px] text-surface-600">{months[i]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden md:block w-44 border-l border-white/[0.04] p-4 bg-surface-950/30">
          <p className="text-[10px] text-surface-500 mb-3 uppercase tracking-widest">Actividad</p>
          <div className="space-y-0">
            {activityData.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="mb-2.5 border-b border-white/[0.03] pb-2.5 last:border-0 last:pb-0 last:mb-0"
              >
                <p className={`text-[10px] font-medium ${a.color}`}>{a.action}</p>
                <p className="text-[8px] text-surface-600 mt-0.5">{a.time}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
