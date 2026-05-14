import { motion } from "framer-motion";

export default function Navbar() {
  const navLinks = [
    { name: "inicio", href: "#inicio" },
    { name: "nosotros", href: "#nosotros" },
    { name: "software", href: "#software" },
    { name: "servicios", href: "#servicios" },
    { name: "productos", href: "#productos" },
    { name: "contacto", href: "#contacto" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-surface-950/70 border-b border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6 py-4 md:py-5 flex justify-between items-center">
        <motion.a
          href="#inicio"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-xl md:text-2xl font-black tracking-wider cursor-pointer"
        >
          ANDER<span className="text-cyan-400 drop-shadow-[0_0_12px_rgba(0,255,255,0.4)]"> TECH</span>
        </motion.a>
        <div className="hidden md:flex gap-8 text-sm">
          {navLinks.map(s => (
            <a
              key={s.name}
              href={s.href}
              className="text-surface-400 hover:text-white transition-colors duration-300 capitalize relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              {s.name}
            </a>
          ))}
        </div>
        <a
          href="#contacto"
          className="hidden md:inline-flex bg-cyan-500/10 border border-cyan-500/25 hover:bg-cyan-500/20 text-cyan-300 px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-300 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]"
        >
          Cotizar →
        </a>
      </div>
    </nav>
  );
}
