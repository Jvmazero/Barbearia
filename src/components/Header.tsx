import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [
  {
    name: 'Início',
    href: '#inicio'
  },
  {
    name: 'Serviços',
    href: '#servicos'
  },
  {
    name: 'Equipe',
    href: '#equipe'
  },
  {
    name: 'Agendar',
    href: '#agendar'
  },
  {
    name: 'Contato',
    href: '#contato'
  }];

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offsetTop =
      element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-bravus-black/95 backdrop-blur-md py-4 shadow-lg shadow-black/50 border-b border-bravus-gold/10' : 'bg-transparent py-6'}`}>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div
          className="flex items-center cursor-pointer"
          onClick={() => scrollToSection('#inicio')}>
          
          <span className="font-serif text-2xl font-bold text-bravus-gold tracking-wider">
            BRAVUS
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8">
          {navLinks.map((link) =>
          <button
            key={link.name}
            onClick={() => scrollToSection(link.href)}
            className="text-bravus-cream hover:text-bravus-gold transition-colors text-sm font-medium uppercase tracking-widest">
            
              {link.name}
            </button>
          )}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-bravus-cream hover:text-bravus-gold transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu">
          
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen &&
        <motion.div
          initial={{
            opacity: 0,
            height: 0
          }}
          animate={{
            opacity: 1,
            height: 'auto'
          }}
          exit={{
            opacity: 0,
            height: 0
          }}
          className="md:hidden bg-bravus-charcoal border-b border-bravus-gold/20 overflow-hidden">
          
            <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col">
              {navLinks.map((link) =>
            <button
              key={link.name}
              onClick={() => scrollToSection(link.href)}
              className="text-bravus-cream hover:text-bravus-gold transition-colors text-lg font-serif py-2 text-left border-b border-bravus-gold/10">
              
                  {link.name}
                </button>
            )}
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </header>);

}