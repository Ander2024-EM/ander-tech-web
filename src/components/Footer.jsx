import { Hash, Camera, User, GitBranch } from "lucide-react";

const socialLinks = [
  { Icon: Hash, href: "#", label: "Social 1" },
  { Icon: Camera, href: "#", label: "Social 2" },
  { Icon: User, href: "#", label: "Social 3" },
  { Icon: GitBranch, href: "#", label: "Social 4" },
];

const navLinks = ["Inicio", "Nosotros", "Software", "Servicios", "Productos", "Contacto"];
const serviceLinks = ["PCs Gaming", "PCs Empresariales", "Software POS", "Apps Android", "Soporte Técnico", "Mantenimiento"];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.04] bg-surface-950 pt-12 md:pt-16 pb-6 md:pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 md:gap-10 mb-10 md:mb-12">
          <div className="md:col-span-2">
            <h2 className="text-2xl md:text-3xl font-black mb-3 md:mb-4 tracking-wider">
              ANDER<span className="text-cyan-400 drop-shadow-[0_0_10px_rgba(0,255,255,0.3)]"> TECH</span>
            </h2>
            <p className="text-surface-500 text-sm leading-relaxed max-w-xs mb-5 md:mb-6">
              Soluciones tecnológicas premium para empresas y emprendedores en Guatemala. Hardware, software y soporte en un solo lugar.
            </p>
            <div className="flex gap-2.5">
              {socialLinks.map(({ Icon, href, label }, i) => (
                <a
                  key={i}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-surface-850 border border-white/[0.06] flex items-center justify-center text-surface-500 hover:text-cyan-400 hover:border-cyan-500/20 hover:bg-cyan-500/[0.04] transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-sm mb-3 md:mb-4 text-white/70 uppercase tracking-wider">Navegación</h4>
            <ul className="space-y-2">
              {navLinks.map(l => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="text-surface-500 hover:text-cyan-400 text-sm transition-colors duration-300">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm mb-3 md:mb-4 text-white/70 uppercase tracking-wider">Servicios</h4>
            <ul className="space-y-2">
              {serviceLinks.map(l => (
                <li key={l}>
                  <span className="text-surface-500 text-sm">{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.04] pt-6 md:pt-8 mb-6 md:mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
            <div>
              <h4 className="font-bold text-sm text-white/80 mb-0.5">Mantente actualizado</h4>
              <p className="text-surface-500 text-xs">Recibe ofertas y novedades tecnológicas</p>
            </div>
            <div className="flex gap-2.5 w-full md:w-auto">
              <input
                className="flex-1 md:w-64 bg-surface-900/50 border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white placeholder-surface-600 focus:outline-none focus:border-cyan-500/40 transition-all duration-300"
                placeholder="tu@correo.com"
              />
              <button className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-5 md:px-6 py-2.5 rounded-xl text-sm transition-all duration-300 shadow-[0_0_16px_rgba(6,182,212,0.15)] hover:shadow-[0_0_24px_rgba(6,182,212,0.25)]">
                Suscribirse
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.04] pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4 text-xs md:text-sm text-surface-600">
          <p>© 2026 Ander Tech · Todos los derechos reservados · Flores Costa Cuca, Guatemala</p>
          <div className="flex gap-5 md:gap-6">
            <a href="#" className="hover:text-surface-400 transition-colors duration-300">Privacidad</a>
            <a href="#" className="hover:text-surface-400 transition-colors duration-300">Términos</a>
            <a href="#" className="hover:text-surface-400 transition-colors duration-300">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
