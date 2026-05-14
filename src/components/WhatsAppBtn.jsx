import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { CONTACT_INFO } from "../constants/data";

export default function WhatsAppBtn() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 2500);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.a
      href={CONTACT_INFO.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={show ? { scale: 1, opacity: 1 } : {}}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
      className="fixed bottom-6 md:bottom-8 right-6 md:right-8 z-50 w-12 h-12 md:w-14 md:h-14 rounded-full bg-green-500 flex items-center justify-center shadow-[0_0_24px_rgba(34,197,94,0.3)] hover:shadow-[0_0_40px_rgba(34,197,94,0.45)] transition-shadow duration-300"
    >
      <MessageCircle className="text-white" size={24} fill="white" />
    </motion.a>
  );
}
