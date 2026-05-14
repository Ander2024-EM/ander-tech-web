import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";
import { CONTACT_INFO } from "../constants/data";

const contactItems = [
  { Icon: Phone, title: "WhatsApp", info: `+502 ${CONTACT_INFO.phone}`, sub: "Lun–Sáb 8:00–20:00", href: CONTACT_INFO.whatsappUrl },
  { Icon: Mail, title: "Correo", info: CONTACT_INFO.email, sub: "Respuesta en menos de 2 horas", href: `mailto:${CONTACT_INFO.email}` },
  { Icon: MapPin, title: "Ubicación", info: "Flores Costa Cuca, Quetzaltenango", sub: "Guatemala, C.A.", href: "#" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 70, damping: 18 } }
};

const initialForm = { name: "", phone: "", email: "", service: "", message: "" };

function validate(form) {
  const errors = {};
  if (!form.name.trim() || form.name.trim().length < 2) errors.name = "Ingresa tu nombre completo";
  if (!form.phone.trim()) errors.phone = "Ingresa tu número telefónico";
  if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = "Ingresa un correo válido";
  if (!form.service) errors.service = "Selecciona un servicio";
  if (!form.message.trim() || form.message.trim().length < 10) errors.message = "Escribe al menos 10 caracteres";
  return errors;
}

export default function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validate(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setStatus("sending");

    const msg = encodeURIComponent(
      `Hola Ander Tech, quiero información:\n\nNombre: ${form.name}\nTeléfono: ${form.phone}\nCorreo: ${form.email}\nServicio: ${form.service}\nMensaje: ${form.message}`
    );

    setTimeout(() => {
      setStatus("success");
      setForm(initialForm);
      window.open(`${CONTACT_INFO.whatsappUrl}?text=${msg}`, "_blank");
      setTimeout(() => setStatus("idle"), 4000);
    }, 800);
  };

  return (
    <section id="contacto" className="relative py-24 md:py-32 border-t border-white/[0.04] bg-surface-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/8 border border-cyan-500/15 text-cyan-300 text-xs font-medium tracking-wide uppercase mb-6">
            Contacto
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight">
            Hablemos de<span className="text-cyan-400"> tecnología</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
          <motion.div
            className="space-y-4 md:space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {contactItems.map((item, i) => (
              <motion.a
                key={i}
                href={item.href}
                target={item.href !== "#" ? "_blank" : undefined}
                rel={item.href !== "#" ? "noreferrer" : undefined}
                variants={itemVariants}
                className="flex items-center gap-4 md:gap-5 bg-surface-850 border border-white/[0.06] rounded-xl md:rounded-2xl p-5 md:p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.03)] hover:shadow-[0_0_0_1px_rgba(6,182,212,0.1),0_8px_32px_rgba(0,0,0,0.3)] hover:border-cyan-500/15 transition-all duration-300"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-cyan-500/[0.06] border border-cyan-500/15 flex items-center justify-center flex-shrink-0">
                  <item.Icon className="text-cyan-400" size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-sm md:text-base text-white">{item.title}</h3>
                  <p className="text-surface-300 text-sm">{item.info}</p>
                  <p className="text-surface-500 text-xs mt-0.5">{item.sub}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="bg-surface-850 border border-white/[0.06] rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_8px_32px_rgba(0,0,0,0.25)]"
          >
            <h3 className="text-xl md:text-2xl font-black text-white mb-6">Envíanos un mensaje</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <div>
                  <label className="text-xs text-surface-500 mb-1.5 block font-medium">Nombre</label>
                  <input
                    value={form.name}
                    onChange={e => handleChange("name", e.target.value)}
                    className={`w-full bg-surface-900/50 border rounded-xl px-4 py-3 text-sm text-white placeholder-surface-600 focus:outline-none transition-all duration-300 ${
                      errors.name ? "border-red-400/40 focus:border-red-400/60" : "border-white/[0.08] focus:border-cyan-500/40"
                    }`}
                    placeholder="Tu nombre"
                  />
                  {errors.name && <p className="text-red-400/80 text-[10px] mt-1 flex items-center gap-1"><AlertCircle size={10} />{errors.name}</p>}
                </div>
                <div>
                  <label className="text-xs text-surface-500 mb-1.5 block font-medium">Teléfono</label>
                  <input
                    value={form.phone}
                    onChange={e => handleChange("phone", e.target.value)}
                    className={`w-full bg-surface-900/50 border rounded-xl px-4 py-3 text-sm text-white placeholder-surface-600 focus:outline-none transition-all duration-300 ${
                      errors.phone ? "border-red-400/40 focus:border-red-400/60" : "border-white/[0.08] focus:border-cyan-500/40"
                    }`}
                    placeholder="+502 xxxx-xxxx"
                  />
                  {errors.phone && <p className="text-red-400/80 text-[10px] mt-1 flex items-center gap-1"><AlertCircle size={10} />{errors.phone}</p>}
                </div>
              </div>
              <div>
                <label className="text-xs text-surface-500 mb-1.5 block font-medium">Correo electrónico</label>
                <input
                  value={form.email}
                  onChange={e => handleChange("email", e.target.value)}
                  className={`w-full bg-surface-900/50 border rounded-xl px-4 py-3 text-sm text-white placeholder-surface-600 focus:outline-none transition-all duration-300 ${
                    errors.email ? "border-red-400/40 focus:border-red-400/60" : "border-white/[0.08] focus:border-cyan-500/40"
                  }`}
                  placeholder="tu@correo.com"
                />
                {errors.email && <p className="text-red-400/80 text-[10px] mt-1 flex items-center gap-1"><AlertCircle size={10} />{errors.email}</p>}
              </div>
              <div>
                <label className="text-xs text-surface-500 mb-1.5 block font-medium">Servicio de interés</label>
                <select
                  value={form.service}
                  onChange={e => handleChange("service", e.target.value)}
                  className={`w-full bg-surface-900/50 border rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-300 ${
                    errors.service ? "border-red-400/40 focus:border-red-400/60" : "border-white/[0.08] focus:border-cyan-500/40"
                  } ${form.service ? "text-white" : "text-surface-600"}`}
                >
                  <option value="" className="bg-surface-900">Selecciona un servicio</option>
                  <option className="bg-surface-900">PC Personalizada</option>
                  <option className="bg-surface-900">Software Empresarial</option>
                  <option className="bg-surface-900">Soporte Técnico</option>
                  <option className="bg-surface-900">App Móvil</option>
                  <option className="bg-surface-900">Otro</option>
                </select>
                {errors.service && <p className="text-red-400/80 text-[10px] mt-1 flex items-center gap-1"><AlertCircle size={10} />{errors.service}</p>}
              </div>
              <div>
                <label className="text-xs text-surface-500 mb-1.5 block font-medium">Mensaje</label>
                <textarea
                  value={form.message}
                  onChange={e => handleChange("message", e.target.value)}
                  rows={4}
                  className={`w-full bg-surface-900/50 border rounded-xl px-4 py-3 text-sm text-white placeholder-surface-600 focus:outline-none transition-all duration-300 resize-none ${
                    errors.message ? "border-red-400/40 focus:border-red-400/60" : "border-white/[0.08] focus:border-cyan-500/40"
                  }`}
                  placeholder="Cuéntanos sobre tu proyecto..."
                />
                {errors.message && <p className="text-red-400/80 text-[10px] mt-1 flex items-center gap-1"><AlertCircle size={10} />{errors.message}</p>}
              </div>
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-center gap-2 w-full py-3.5 md:py-4 rounded-xl bg-green-500/15 border border-green-500/30 text-green-400 font-bold text-sm md:text-base"
                  >
                    <CheckCircle size={17} /> Mensaje enviado con éxito
                  </motion.div>
                ) : (
                  <motion.button
                    key="submit"
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full bg-cyan-500 hover:bg-cyan-400 disabled:bg-cyan-500/50 disabled:cursor-not-allowed text-black font-bold py-3.5 md:py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_24px_rgba(6,182,212,0.2)] hover:shadow-[0_0_40px_rgba(6,182,212,0.35)] text-sm md:text-base"
                  >
                    {status === "sending" ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Send size={17} />
                      </motion.div>
                    ) : (
                      <Send size={17} />
                    )}
                    {status === "sending" ? "Enviando..." : "Enviar Mensaje"}
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
