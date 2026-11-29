import { useState } from "react";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import TechEcosystem from "./components/sections/TechEcosystem";
import Footer from "./components/layout/Footer";
import ContactModal from "./components/ui/ContactModal";

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const openContact = () => setIsContactOpen(true);
  const closeContact = () => setIsContactOpen(false);

  return (
    <div className="min-h-screen bg-[#07020f] text-white">
      <main className="w-full space-y-3 p-3 sm:space-y-4 sm:p-4">
        <Hero onOpenContact={openContact} />
        <Services />
        <Projects onOpenContact={openContact} />
        <Experience />
        <TechEcosystem />
        <Footer onOpenContact={openContact} />
      </main>

      <ContactModal isOpen={isContactOpen} onClose={closeContact} />
    </div>
  );
}