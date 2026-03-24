import React from 'react';
import { motion } from 'framer-motion';
import { CalendarIcon } from 'lucide-react';
export function Hero() {
  const scrollToBooking = () => {
    const element = document.querySelector('#agendar');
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
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-bravus-charcoal to-bravus-black opacity-50 z-0"></div>

      {/* Subtle Barber Pole Accent Lines */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-bravus-red via-white to-bravus-blue opacity-20 z-0"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 flex flex-col items-center text-center">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            duration: 0.8,
            ease: 'easeOut'
          }}
          className="mb-8">
          
          <img
            src="/WhatsApp_Image_2026-03-24_at_13.26.58.jpg"
            alt="Bravus Barbershop Logo"
            className="w-64 md:w-80 lg:w-96 h-auto object-contain drop-shadow-[0_0_15px_rgba(197,165,90,0.3)] rounded-full" />
          
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.6,
            delay: 0.3
          }}>
          
          <h1 className="text-4xl md:text-6xl font-serif text-bravus-cream mb-4 tracking-wide">
            Tradição &{' '}
            <span className="text-bravus-gold italic">Excelência</span>
          </h1>
          <p className="text-lg md:text-xl text-bravus-cream/80 max-w-2xl mx-auto mb-10 font-light">
            A verdadeira experiência de barbearia clássica. Cortes impecáveis,
            ambiente exclusivo e atendimento de primeira desde 2024.
          </p>

          <button
            onClick={scrollToBooking}
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-bravus-black bg-bravus-gold rounded-sm overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(197,165,90,0.4)]">
            
            <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
            <CalendarIcon className="w-5 h-5 mr-2" />
            <span className="relative uppercase tracking-widest text-sm">
              Agende seu Horário
            </span>
          </button>
        </motion.div>
      </div>
    </section>);

}