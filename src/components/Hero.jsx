import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Monitor,
  Cpu,
  Wrench,
  Smartphone,
  Globe,
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 80,
      damping: 20,
    },
  },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function Hero() {
  const words = [
    "Profesional",
    "Premium",
    "Empresarial",
    "Innovadora",
    "Moderna",
  ];

  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const displayText = words[currentWord];

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center pt-28 md:pt-32 overflow-hidden bg-surface-950"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/[0.02] via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center w-full">
        <motion.div
          variants={stagger}
          initial="initial"
          animate="animate"
          className="relative"
        >
          <motion.div
            variants={fadeInUp}
            transition={{
              delay: 0.15,
              type: "spring",
              stiffness: 80,
              damping: 20,
            }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/[0.06] text-cyan-300 text-sm font-medium mb-8 shadow-[0_0_20px_rgba(6,182,212,0.05)]"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(0,255,255,0.5)]" />
            Empresa Tecnológica Premium · Guatemala
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-5xl sm:text-7xl md:text-8xl font-black leading-[0.92] tracking-tight"
          >
            Tecnología
            <br />

            <motion.span
              key={displayText}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-cyan-400 drop-shadow-[0_0_40px_rgba(0,255,255,0.3)] block"
            >
              {displayText}
            </motion.span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-surface-400 text-base md:text-xl leading-relaxed mt-6 md:mt-8 max-w-xl"
          >
            Venta de computadoras personalizadas, mantenimiento profesional y
            desarrollo de software empresarial para negocios, estudiantes y
            empresas.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap gap-4 mt-8 md:mt-10"
          >
            <a
              href="#servicios"
              className="group relative overflow-hidden bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 px-7 py-4 md:px-8 md:py-5 rounded-2xl font-bold text-black flex items-center gap-3 shadow-[0_0_30px_rgba(6,182,212,0.25)] hover:shadow-[0_0_50px_rgba(6,182,212,0.4)]"
            >
              <span className="relative z-10">Explorar Servicios</span>

              <ArrowRight
                className="relative z-10 group-hover:translate-x-1 transition-transform"
                size={20}
              />
            </a>

            <a
              href="#productos"
              className="border border-white/10 hover:border-cyan-400/40 hover:text-cyan-300 transition-all duration-300 px-7 py-4 md:px-8 md:py-5 rounded-2xl font-bold backdrop-blur-xl bg-white/[0.02] hover:bg-cyan-500/[0.04]"
            >
              Ver Productos
            </a>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap gap-8 md:gap-12 mt-12 md:mt-16"
          >
            {[
              { n: "+120", l: "Clientes atendidos" },
              { n: "+35", l: "PCs ensambladas" },
              { n: "+15", l: "Sistemas desarrollados" },
              { n: "5★", l: "Calificación promedio" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.7 + i * 0.1,
                  type: "spring",
                  stiffness: 60,
                  damping: 15,
                }}
                className="relative"
              >
                <h3 className="text-3xl md:text-4xl font-black text-cyan-400 drop-shadow-[0_0_15px_rgba(0,255,255,0.15)]">
                  {s.n}
                </h3>

                <p className="text-surface-500 text-sm md:text-base mt-1.5">
                  {s.l}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 1.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative hidden lg:block"
        >
          <div className="absolute inset-0 bg-cyan-500 blur-[120px] opacity-[0.08] rounded-full" />

          <div className="relative bg-surface-900/80 border border-white/[0.06] backdrop-blur-2xl rounded-3xl md:rounded-[40px] p-6 md:p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_20px_60px_rgba(0,0,0,0.5),0_0_80px_rgba(6,182,212,0.05)]">
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              {[
                { Icon: Monitor, label: "PCs Gamer" },
                { Icon: Cpu, label: "Software" },
                { Icon: Wrench, label: "Soporte" },
                { Icon: Smartphone, label: "Apps Móviles" },
              ].map(({ Icon, label }, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                  className="bg-black/40 border border-white/[0.06] hover:border-cyan-500/25 rounded-2xl md:rounded-3xl p-5 md:p-6 cursor-pointer transition-colors duration-300 group"
                >
                  <Icon
                    className="text-cyan-400 mb-3 md:mb-4 group-hover:drop-shadow-[0_0_12px_rgba(0,255,255,0.4)] transition-all duration-300"
                    size={32}
                  />

                  <h3 className="font-bold text-base md:text-lg text-white/80 group-hover:text-white transition-colors">
                    {label}
                  </h3>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 md:mt-6 bg-gradient-to-br from-cyan-500 via-cyan-400 to-blue-500 rounded-2xl p-4 md:p-5 text-black flex justify-between items-center shadow-[0_0_40px_rgba(6,182,212,0.2)]">
              <div>
                <h3 className="text-xl md:text-2xl font-black">2026</h3>

                <p className="font-semibold text-sm opacity-80">
                  Innovación tecnológica
                </p>
              </div>

              <Globe size={36} className="opacity-60" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}