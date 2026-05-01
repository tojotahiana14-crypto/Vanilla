/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { 
  Palette, 
  Layers, 
  Monitor, 
  ArrowUpRight, 
  MapPin, 
  Mail,
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect } from "react";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "À propos", href: "#about" },
    { name: "Projets", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 will-change-transform ${isScrolled ? "py-4 bg-vanilla-bg/90 backdrop-blur-xl border-b border-black/5" : "py-6 md:py-8 bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.a 
          href="#"
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="text-xl font-medium tracking-tight hover:opacity-70 transition-opacity"
        >
          Vanilla Web
        </motion.a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-vanilla-dark/60 hover:text-vanilla-dark transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-vanilla-accent transition-all group-hover:w-full" />
            </motion.a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 -mr-2 focus:outline-none" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 bg-vanilla-bg border-b border-black/5 overflow-hidden md:hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link, i) => (
                <motion.a 
                  key={link.name} 
                  href={link.href} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-light tracking-tight border-b border-black/5 pb-2"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
const Hero = () => {
  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-center px-6 pt-24 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 md:space-y-8"
        >
          <div className="space-y-4 md:space-y-6">
            <motion.h1 
              className="text-fluid-h1 font-light tracking-tighter leading-[0.9] -ml-1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              Vanilla Web
            </motion.h1>
            <motion.h2 
              className="text-xl sm:text-2xl md:text-3xl font-serif italic text-vanilla-dark/70"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              Design qui valorise votre image
            </motion.h2>
          </div>
          
          <motion.p 
            className="text-base sm:text-lg md:text-xl text-vanilla-dark/60 max-w-md leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Nous aidons les entreprises à construire une image moderne et professionnelle grâce au design et au web.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a 
              href="#contact"
              className="group relative inline-flex items-center justify-center gap-2 bg-vanilla-dark text-white px-8 py-4 rounded-full overflow-hidden transition-all text-center"
            >
              <span className="relative z-10 font-medium whitespace-nowrap">Discuter de votre projet</span>
              <ArrowUpRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              <div className="absolute inset-0 bg-vanilla-accent transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="hidden lg:flex flex-col items-end gap-12"
        >
          <div className="text-right space-y-4">
            <p className="text-sm font-medium tracking-[0.2em] uppercase text-vanilla-dark/40">Services</p>
            <div className="text-2xl md:text-3xl space-y-1 font-light">
              <p>Graphic Design</p>
              <p>• Branding</p>
              <p>• Création de site web</p>
            </div>
          </div>
          
          <div className="w-full aspect-[4/5] max-w-sm rounded-2xl bg-white overflow-hidden cinematic-shadow relative group">
             <div className="absolute inset-0 bg-gradient-to-br from-vanilla-accent/5 to-transparent group-hover:opacity-100 transition-opacity" />
             <div className="absolute inset-0 flex items-center justify-center p-12">
               <div className="w-full h-full border border-black/5 rounded-xl flex items-center justify-center">
                  <span className="font-serif italic text-4xl text-vanilla-dark/10">Vanilla</span>
               </div>
             </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative texture background elements */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-vanilla-accent/5 blur-[120px] -z-10 rounded-full" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-blue-400/5 blur-[120px] -z-10 rounded-full" />
    </section>
  );
};

const About = () => {
  const text = "Vanilla Web est un studio créatif spécialisé dans le design graphique, le branding et la création de site web.";
  const words = text.split(" ");

  return (
    <section id="about" className="py-20 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-8 md:p-20 rounded-[2.5rem] cinematic-shadow text-center space-y-10"
        >
          <div className="space-y-4">
            <p className="text-sm font-medium tracking-widest uppercase text-vanilla-accent">À propos</p>
            <h3 className="text-2xl sm:text-3xl md:text-5xl leading-[1.2] font-light flex flex-wrap justify-center gap-x-2 md:gap-x-3">
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  {word}
                </motion.span>
              ))}
            </h3>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            viewport={{ once: true }}
            className="text-2xl font-serif italic text-vanilla-dark/70"
          >
            "Nous créons des designs modernes qui font la différence."
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            viewport={{ once: true }}
            className="text-lg text-vanilla-dark/50 max-w-2xl mx-auto leading-relaxed"
          >
            Notre objectif est d’aider les entreprises à améliorer leur image, attirer plus de clients et se démarquer dans un marché de plus en plus digital.
          </motion.p>

          <div className="pt-12 border-t border-black/5">
            <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-vanilla-dark/20 mb-8">Partenaires de confiance</p>
            <div className="flex flex-wrap justify-center items-center gap-x-8 md:gap-x-12 gap-y-6 md:gap-y-8">
              {["Studio Mono", "Arcane", "Lumina", "Vertex", "Opal"].map((client, i) => (
                <motion.span
                  key={client}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 0.4 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.2 + (i * 0.1) }}
                  whileHover={{ opacity: 1, scale: 1.05 }}
                  className="font-serif italic text-lg md:text-2xl grayscale hover:grayscale-0 cursor-default transition-all"
                >
                  {client}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ServiceCard = ({ icon: Icon, title, description, index }: { icon: any, title: string, description: string, index: number, key?: any }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      whileHover={{ y: -8 }}
      className="bg-white/50 p-8 md:p-10 rounded-3xl border border-black/[0.03] cinematic-shadow group transition-all hover:bg-white"
    >
      <div className="w-14 h-14 bg-vanilla-bg rounded-2xl flex items-center justify-center mb-8 border border-black/5 group-hover:bg-vanilla-accent group-hover:text-white transition-colors duration-500">
        <Icon size={24} />
      </div>
      <h4 className="text-2xl font-medium mb-4">{title}</h4>
      <p className="text-vanilla-dark/50 leading-relaxed">{description}</p>
    </motion.div>
  );
};

const Services = () => {
  const services = [
    {
      icon: Palette,
      title: "Graphic Design",
      description: "Création de visuels modernes et professionnels pour votre communication. Nous donnons vie à vos idées avec précision."
    },
    {
      icon: Layers,
      title: "Branding",
      description: "Développement d’une identité visuelle forte et cohérente. On ne crée pas qu'un logo, mais une âme pour votre marque."
    },
    {
      icon: Monitor,
      title: "Création de site web",
      description: "Conception de sites modernes, rapides et adaptés à votre activité. Une présence digitale fluide et impactante."
    }
  ];

  return (
    <section id="services" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 space-y-4">
          <p className="text-sm font-medium tracking-widest uppercase text-vanilla-accent">Nos services</p>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight">Ce que nous faisons</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <ServiceCard key={i} {...service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ValueStatement = () => {
  return (
    <section className="py-40 px-6 bg-white overflow-hidden relative">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h3
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-7xl font-light leading-tight tracking-tight"
        >
          Nous créons des solutions modernes qui renforcent votre{" "}
          <span className="font-serif italic text-vanilla-accent">image</span> et attirent vos{" "}
          <span className="relative">
            clients
            <motion.span 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ delay: 0.5, duration: 1 }}
              className="absolute -bottom-2 left-0 h-px bg-vanilla-accent/30"
            />
          </span>.
        </motion.h3>
      </div>
    </section>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <p className="text-sm font-medium tracking-widest uppercase text-vanilla-accent">Portfolio</p>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight">Projets</h2>
          </div>
          <p className="text-vanilla-dark/50 max-w-sm">
            Projets en cours de création. Nous travaillons actuellement sur des réalisations modernes pour nos futurs clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {[1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="aspect-[16/10] bg-white rounded-3xl cinematic-shadow flex items-center justify-center p-12 border border-black/5"
            >
              <div className="text-center space-y-2 opacity-20">
                <p className="text-sm font-medium uppercase tracking-widest">Client Next</p>
                <p className="font-serif italic text-2xl">Coming Soon</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section id="contact" className="py-20 md:py-40 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-vanilla-dark rounded-[2.5rem] md:rounded-[3rem] p-10 md:p-32 text-center text-white relative overflow-hidden">
          <div className="relative z-10 space-y-10 group">
            <h2 className="text-4xl sm:text-6xl md:text-[7rem] font-light tracking-tighter leading-none group-hover:scale-[1.02] transition-transform duration-700">
              Travaillons ensemble
            </h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <a 
                href="mailto:contact.vanillaweb@gmail.com"
                className="inline-flex items-center justify-center gap-3 bg-white text-vanilla-dark px-10 py-5 sm:px-12 sm:py-6 rounded-full font-medium hover:bg-vanilla-accent hover:text-white transition-all transform hover:scale-105 duration-500 w-full sm:w-auto"
              >
                Contactez-nous
                <ChevronRight size={20} />
              </a>
            </motion.div>
          </div>
          
          {/* Animated decorative circles */}
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3] 
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute -top-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" 
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.4, 0.2] 
            }}
            transition={{ duration: 10, repeat: Infinity, delay: 1 }}
            className="absolute -bottom-48 -left-48 w-[30rem] h-[30rem] bg-vanilla-accent/20 rounded-full blur-3xl pointer-events-none" 
          />
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 px-6 border-t border-black/[0.03]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:items-end">
        <div className="space-y-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-medium tracking-tight">Vanilla Web</h3>
            <p className="text-vanilla-dark/40 max-w-xs">
              Élever votre image digitale avec une esthétique minimaliste et performante.
            </p>
          </div>
          
          <div className="flex flex-col gap-6 text-sm font-medium tracking-wide">
            <a href="mailto:contact.vanillaweb@gmail.com" className="flex items-center gap-3 hover:text-vanilla-accent transition-colors">
              <Mail size={16} className="text-vanilla-accent" />
              contact.vanillaweb@gmail.com
            </a>
            <div className="flex items-center gap-3">
              <MapPin size={16} className="text-vanilla-accent" />
              Antananarivo, Madagascar
            </div>
          </div>
        </div>

        <div className="flex flex-col md:items-end gap-12">
          <div className="flex gap-12 text-sm font-semibold uppercase tracking-widest text-vanilla-dark/40">
            <a href="#" className="hover:text-vanilla-dark transition-colors">Instagram</a>
            <a href="#" className="hover:text-vanilla-dark transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-vanilla-dark transition-colors">Behance</a>
          </div>
          <p className="text-sm text-vanilla-dark/30">
            © {new Date().getFullYear()} Vanilla Web. Design & Build with passion.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-vanilla-accent/20 selection:text-vanilla-accent">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <ValueStatement />
      <Projects />
      <CTA />
      <Footer />
      
      {/* Custom slow scroll smooth visual */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-vanilla-accent origin-left z-50"
        style={{ scaleX: useScroll().scrollYProgress }}
      />
    </div>
  );
}
