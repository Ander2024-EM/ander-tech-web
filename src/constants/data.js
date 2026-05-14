import gamingPc from "../assets/products/gaming-pc.png";
import laptop from "../assets/products/laptop.png";
import setup from "../assets/products/setup.webp";
import empresarial from "../assets/products/office.png";

export const CONTACT_INFO = {
  phone: "54266873",
  email: "albertelias924@gmail.com",
  whatsappUrl: "https://wa.me/50254266873",
  location: "Flores Costa Cuca, Guatemala"
};

export const PRODUCTS = [
  { 
    title: "Gaming RTX", 
    price: "Q8,500", 
    image: gamingPc, 
    desc: "Computadora gamer de alto rendimiento ideal para streaming, gaming competitivo y edición profesional.", 
    specs: ["RTX 4070", "Ryzen 7", "SSD NVMe 1TB", "32GB RAM", "750W"], 
    dark: true 
  },
  { 
    title: "Business Pro", 
    price: "Q5,200", 
    image: laptop, 
    desc: "Laptop empresarial moderna enfocada en productividad, oficina y trabajo remoto.", 
    specs: ["Intel i7", "16GB RAM", "SSD 512GB", "FHD IPS"], 
    featured: true 
  },
  { 
    title: "Setup Dev", 
    price: "Q11,500", 
    image: setup, 
    desc: "Setup premium para programación, desarrollo de software y productividad avanzada.", 
    specs: ["Dual Monitor", "Mecánico", "UltraWide", "Ryzen 9"], 
    dark: true 
  },
  { 
    title: "Office Setup", 
    price: "Q6,800", 
    image: empresarial, 
    desc: "Equipamiento profesional para oficinas y productividad empresarial moderna.", 
    specs: ["Core i5", "Office 365", "Business SSD", "16GB"], 
    dark: true 
  }
];

export const TESTIMONIALS = [
  { name: "Carlos Mendoza", role: "Gerente General · Comercial Mendoza", text: "Ander Tech transformó nuestra empresa. Implementaron un sistema de inventario y punto de venta en tiempo récord. El soporte es increíble.", stars: 5, initials: "CM" },
  { name: "Andrea López", role: "Diseñadora · Estudio Creativo AL", text: "Mi setup de diseño es exactamente lo que necesitaba. Rápido, silencioso y potente. La atención personalizada hizo toda la diferencia.", stars: 5, initials: "AL" },
  { name: "Roberto García", role: "Director · Academia Tecnológica RG", text: "Compramos 15 computadoras para nuestro laboratorio. Excelente precio, soporte post-venta y mantenimiento programado. 100% recomendados.", stars: 5, initials: "RG" },
  { name: "Mónica Flores", role: "Emprendedora · Tienda Flores Online", text: "El sistema de facturación y catálogo que desarrollaron para mi tienda aumentó mis ventas un 40%. Profesionales al máximo.", stars: 5, initials: "MF" },
  { name: "Diego Herrera", role: "Gamer · Content Creator", text: "Mi PC gamer supera todas mis expectativas. Streaming en 4K sin problemas. El ensamblado es perfecto, sin vibración ni ruido.", stars: 5, initials: "DH" },
  { name: "Patricia Ruiz", role: "CTO · Fintech Guatemala", text: "Desarrollaron nuestro sistema administrativo con dashboard en tiempo real. La calidad del código y la documentación son de primer nivel.", stars: 5, initials: "PR" },
];

export const CLIENTS = [
  { name: "Comercial Mendoza", initials: "CM", industry: "Retail" },
  { name: "Estudio Creativo AL", initials: "AL", industry: "Diseño" },
  { name: "Academia Tecnológica RG", initials: "RG", industry: "Educación" },
  { name: "Tienda Flores Online", initials: "TF", industry: "E-commerce" },
  { name: "Fintech Guatemala", initials: "FG", industry: "Finanzas" },
  { name: "Grupo Empresarial Cruz", initials: "GC", industry: "Corporativo" },
  { name: "Clínica Dental Moderna", initials: "CD", industry: "Salud" },
  { name: "Distribuidora Occidental", initials: "DO", industry: "Logística" },
];

export const FAQS = [
  { q: "¿Cuánto tarda el ensamblado de una PC?", a: "Entre 24 y 72 horas hábiles dependiendo de la complejidad y disponibilidad de componentes. PCs estándar: 24h. Gaming de alto nivel: 48-72h." },
  { q: "¿Ofrecen garantía en sus productos?", a: "Sí, todas nuestras PCs tienen garantía de 1 año en mano de obra y seguimos la garantía del fabricante en componentes (varía de 1 a 5 años por pieza)." },
  { q: "¿Desarrollan software a medida?", a: "Absolutamente. Desarrollamos sistemas POS, ERP, CRM, aplicaciones web y móviles. El tiempo y costo dependen del alcance del proyecto." },
  { q: "¿Aceptan pagos en cuotas?", a: "Sí, ofrecemos financiamiento con tarjetas de crédito de todos los bancos guatemaltecos. También aceptamos transferencias y depósitos." },
  { q: "¿Hacen soporte a domicilio?", a: "Sí, atendemos en Coatepeque, Flores Costa Cuca, El Palmar y municipios aledaños. Consulta disponibilidad para tu área." },
  { q: "¿Cuánto cuesta un sistema administrativo?", a: "Los sistemas básicos (POS + inventario) inician desde Q2,500. Sistemas completos con módulos avanzados desde Q8,000. Cotización sin costo." },
];
