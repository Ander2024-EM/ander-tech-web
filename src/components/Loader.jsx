import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Loader({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);

          setTimeout(() => {
            onDone();
          }, 500);

          return 100;
        }

        return p + 2;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-[#020617]"
      exit={{ opacity: 0 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* Glow Background */}
      <div className="absolute w-[500px] h-[500px] bg-cyan-500/10 blur-[140px] rounded-full" />

      {/* Logo */}
      <motion.h1
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative text-5xl md:text-7xl font-black tracking-[0.12em] mb-10"
      >
        <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]">
          ANDER
        </span>

        <span className="text-cyan-400 drop-shadow-[0_0_35px_rgba(0,255,255,0.55)]">
          TECH
        </span>
      </motion.h1>

      {/* Progress Bar */}
      <div className="relative w-72 md:w-80 h-[4px] bg-white/[0.06] rounded-full overflow-hidden backdrop-blur-xl border border-white/[0.03]">
        <motion.div
          className="absolute left-0 top-0 h-full bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-500 rounded-full shadow-[0_0_25px_rgba(0,255,255,0.5)]"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{
            ease: "easeOut",
          }}
        />
      </div>

      {/* Loading Text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
        }}
        className="text-slate-400 text-xs md:text-sm mt-5 tracking-[0.35em] uppercase"
      >
        Iniciando Sistema...
      </motion.p>

      {/* Percentage */}
      <motion.span
        key={progress}
        initial={{ opacity: 0.4 }}
        animate={{ opacity: 1 }}
        className="mt-3 text-cyan-400 text-sm font-semibold"
      >
        {progress}%
      </motion.span>
    </motion.div>
  );
}