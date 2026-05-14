import { motion } from "framer-motion";
import { BarChart2, TrendingUp, Smartphone, Database, Globe, ShieldCheck } from "lucide-react";
import DashboardMockup from "./DashboardMockup";
import POSMockup from "./POSMockup";
import AppMockup from "./AppMockup";

const sectionVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const featureVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 70, damping: 18 } }
};

export default function SoftwareSection() {
  return (
    <section id="software" className="relative py-24 md:py-32 border-t border-white/[0.04] bg-surface-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/8 border border-cyan-500/15 text-cyan-300 text-xs font-medium tracking-wide uppercase mb-6">
            Software Empresarial
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight">
            Sistemas que<span className="text-cyan-400"> impulsan</span><br />tu negocio
          </h2>
          <p className="text-surface-400 text-base md:text-xl mt-4 md:mt-6 max-w-2xl mx-auto leading-relaxed">
            Desarrollamos plataformas digitales completas — desde dashboards administrativos hasta aplicaciones móviles.
          </p>
        </motion.div>

        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-12 md:mb-16"
        >
          <div className="flex items-center gap-3 md:gap-4 mb-6">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/8 border border-cyan-500/15 flex items-center justify-center">
              <BarChart2 className="text-cyan-400" size={20} />
            </div>
            <div>
              <h3 className="font-bold text-lg md:text-xl text-white">Panel Administrativo</h3>
              <p className="text-surface-500 text-sm">Dashboard en tiempo real con analytics, reportes y gestión completa</p>
            </div>
          </div>
          <DashboardMockup />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <div className="flex items-center gap-3 md:gap-4 mb-6">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/8 border border-cyan-500/15 flex items-center justify-center">
                <TrendingUp className="text-cyan-400" size={20} />
              </div>
              <div>
                <h3 className="font-bold text-lg md:text-xl text-white">Sistema POS</h3>
                <p className="text-surface-500 text-sm">Punto de venta con facturación automática y control de inventario</p>
              </div>
            </div>
            <POSMockup />
          </motion.div>

          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <div className="flex items-center gap-3 md:gap-4 mb-6">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/8 border border-cyan-500/15 flex items-center justify-center">
                <Smartphone className="text-cyan-400" size={20} />
              </div>
              <div>
                <h3 className="font-bold text-lg md:text-xl text-white">App Android</h3>
                <p className="text-surface-500 text-sm">Gestión empresarial desde tu smartphone en cualquier lugar</p>
              </div>
            </div>
            <AppMockup />
          </motion.div>
        </div>

        <motion.div
          className="grid md:grid-cols-3 gap-5 md:gap-6 mt-12"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {[
            { icon: Database, title: "Base de Datos", desc: "PostgreSQL, MySQL, Firebase con respaldo automático en la nube" },
            { icon: Globe, title: "Web & API", desc: "Aplicaciones web modernas con React, Node.js y REST APIs seguras" },
            { icon: ShieldCheck, title: "Seguridad", desc: "Autenticación JWT, encriptación de datos y backups automatizados" },
          ].map((f, i) => (
            <motion.div
              key={i}
              variants={featureVariants}
              className="bg-surface-850 border border-white/[0.06] rounded-xl md:rounded-2xl p-5 md:p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_4px_16px_rgba(0,0,0,0.2)] hover:border-cyan-500/15 hover:shadow-[0_0_0_1px_rgba(6,182,212,0.08),0_8px_30px_rgba(0,0,0,0.3)] transition-all duration-500"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-500/8 border border-cyan-500/15 flex items-center justify-center mb-3">
                <f.icon className="text-cyan-400" size={20} />
              </div>
              <h4 className="font-bold text-white mb-1.5">{f.title}</h4>
              <p className="text-surface-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
