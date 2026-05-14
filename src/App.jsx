import { useState } from "react";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBand from "./components/TrustBand";
import AboutSection from "./components/AboutSection";
import ClientsSection from "./components/ClientsSection";
import SoftwareSection from "./components/SoftwareSection";
import ServicesSection from "./components/ServicesSection";
import ProductsSection from "./components/ProductsSection";
import ProcessSection from "./components/ProcessSection";
import TestimonialsSection from "./components/TestimonialsSection";
import FAQSection from "./components/FAQSection";
import BigCTA from "./components/BigCTA";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ProductModal from "./components/ProductModal";
import Particles from "./components/Particles";
import CursorGlow from "./components/CursorGlow";
import ScrollProgress from "./components/ScrollProgress";
import GridBg from "./components/GridBg";
import Loader from "./components/Loader";
import WhatsAppBtn from "./components/WhatsAppBtn";

function App() {
  const [loaded, setLoaded] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  if (!loaded) {
    return <Loader onDone={() => setLoaded(true)} />;
  }

  return (
    <div className="bg-surface-950 text-white overflow-hidden">
      <ScrollProgress />
      <CursorGlow />
      <GridBg />
      <Particles />
      <WhatsAppBtn />

      <div className="fixed inset-0 -z-8 pointer-events-none overflow-hidden">
        <div className="absolute top-[-200px] left-[-100px] w-[600px] md:w-[700px] h-[600px] md:h-[700px] bg-cyan-500/5 blur-[200px] rounded-full" />
        <div className="absolute bottom-[-300px] right-[-150px] w-[600px] md:w-[800px] h-[600px] md:h-[800px] bg-blue-600/5 blur-[240px] rounded-full" />
        <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[500px] h-[400px] md:h-[500px] bg-purple-500/3 blur-[180px] rounded-full" />
      </div>

      <Navbar />
      <Hero />
      <TrustBand />
      <AboutSection />
      <ClientsSection />
      <SoftwareSection />
      <ServicesSection />
      <ProductsSection onSelectProduct={setSelectedProduct} />
      <ProcessSection />
      <TestimonialsSection />
      <FAQSection />
      <BigCTA />
      <ContactSection />
      <Footer />

      <AnimatePresence>
        {selectedProduct && (
          <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
