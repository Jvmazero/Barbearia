import React from 'react';
import { MapPinIcon, PhoneIcon, InstagramIcon, ClockIcon } from 'lucide-react';
export function Footer() {
  return (
    <footer
      id="contato"
      className="bg-bravus-charcoal border-t border-bravus-gold/20 pt-16 pb-8">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand & Social */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="font-serif text-3xl font-bold text-bravus-gold tracking-wider mb-4">
              BRAVUS
            </span>
            <p className="text-bravus-cream/60 mb-6 max-w-xs">
              A verdadeira experiência de barbearia clássica. Tradição,
              excelência e estilo desde 2024.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-bravus-black border border-bravus-gold/30 flex items-center justify-center text-bravus-gold hover:bg-bravus-gold hover:text-bravus-black transition-all">
                
                <InstagramIcon size={20} />
              </a>
              {/* Add other social icons if needed */}
            </div>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-lg font-serif text-bravus-cream mb-6 uppercase tracking-widest border-b border-bravus-gold/30 pb-2 inline-block">
              Contato
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start text-bravus-cream/70">
                <MapPinIcon
                  className="text-bravus-gold mr-3 mt-1 flex-shrink-0"
                  size={18} />
                
                <span>
                  Rua das Flores, 123
                  <br />
                  Centro, Cidade - UF
                </span>
              </li>
              <li className="flex items-center text-bravus-cream/70">
                <PhoneIcon
                  className="text-bravus-gold mr-3 flex-shrink-0"
                  size={18} />
                
                <span>(00) 99999-9999</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-lg font-serif text-bravus-cream mb-6 uppercase tracking-widest border-b border-bravus-gold/30 pb-2 inline-block">
              Horários
            </h4>
            <ul className="space-y-3 w-full max-w-xs">
              <li className="flex justify-between text-bravus-cream/70 border-b border-bravus-cream/10 pb-2">
                <span>Segunda - Sexta</span>
                <span className="text-bravus-gold">09:00 - 20:00</span>
              </li>
              <li className="flex justify-between text-bravus-cream/70 border-b border-bravus-cream/10 pb-2">
                <span>Sábado</span>
                <span className="text-bravus-gold">09:00 - 18:00</span>
              </li>
              <li className="flex justify-between text-bravus-cream/70 pb-2">
                <span>Domingo</span>
                <span className="text-bravus-red">Fechado</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-bravus-gold/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-bravus-cream/40">
          <p>
            &copy; {new Date().getFullYear()} Bravus Barbershop. Todos os
            direitos reservados.
          </p>
          <p className="mt-2 md:mt-0">Desenvolvido com excelência.</p>
        </div>
      </div>
    </footer>);

}