import { motion } from "framer-motion";
import { MessageCircle, Mail } from "lucide-react";
import { CONTACT_INFO } from "../constants/data";

export default function BigCTA() {
  return (
    <section className="py-24 md:py-32 border-t border-white/[0.04] bg-surface-950">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-gradient-to-br from-cyan-500/[0.06] via-cyan-500/[0.03] to-blue-600/[0.06] border border-cyan-500/15 rounded-3xl md:rounded-[50px] p-8 md:p-16 overflow-hidden shadow-[0_0_0_1px_rgba(6,182,212,0.05),0_20px_60px_rgba(0,0,0,0.3)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.06)_0%,transparent_70%)]" />
          <div className="relative">
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 tracking-tight">
              ¿Listo para<br /><span className="text-cyan-400 drop-shadow-[0_0_20px_rgba(0,255,255,0.2)]">transformar</span> tu negocio?
            </h2>
            <p className="text-surface-400 text-base md:text-xl mb-8 md:mb-10 max-w-xl mx-auto leading-relaxed">
              Escríbenos hoy y recibe una consulta gratuita. Sin compromisos.
            </p>
            <div className="flex flex-wrap gap-4 md:gap-5 justify-center">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="group bg-green-500 hover:bg-green-400 text-white px-8 md:px-10 py-4 md:py-5 rounded-2xl font-bold text-base md:text-lg flex items-center gap-3 transition-all duration-300 shadow-[0_0_30px_rgba(34,197,94,0.2)] hover:shadow-[0_0_50px_rgba(34,197,94,0.35)]"
              >
                <MessageCircle size={20} className="group-hover:scale-110 transition-transform" /> WhatsApp Ahora
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="group border border-white/15 hover:border-cyan-400/40 hover:text-cyan-300 text-white px-8 md:px-10 py-4 md:py-5 rounded-2xl font-bold text-base md:text-lg flex items-center gap-3 transition-all duration-300 bg-white/[0.02] hover:bg-cyan-500/[0.04]"
              >
                <Mail size={20} /> Enviar Email
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
