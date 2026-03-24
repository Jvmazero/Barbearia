import React from 'react';
import { motion } from 'framer-motion';
const barbers = [
{
  name: 'Lucas',
  initials: 'L',
  specialty: 'Especialista em Degradê',
  desc: 'Mestre nas transições perfeitas e cortes modernos. Se você busca um fade impecável, o Lucas é o cara.'
},
{
  name: 'Rafael',
  initials: 'R',
  specialty: 'Barba e Corte Clássico',
  desc: 'Amante da velha escola. Especialista em toalha quente, navalha afiada e cortes tradicionais com muita classe.'
},
{
  name: 'Diego',
  initials: 'D',
  specialty: 'Cortes Modernos',
  desc: 'Sempre antenado nas últimas tendências. Perfeito para quem quer mudar o visual com estilo e atitude.'
}];

export function Barbers() {
  return (
    <section
      id="equipe"
      className="py-24 bg-bravus-charcoal relative border-y border-bravus-gold/10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6
          }}
          className="text-center mb-16">
          
          <h2 className="text-3xl md:text-5xl font-serif text-bravus-cream mb-4">
            Nossa Equipe
          </h2>
          <p className="text-bravus-cream/70 max-w-2xl mx-auto">
            Profissionais experientes, apaixonados pela arte da barbearia.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {barbers.map((barber, index) =>
          <motion.div
            key={barber.name}
            initial={{
              opacity: 0,
              scale: 0.95
            }}
            whileInView={{
              opacity: 1,
              scale: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.1
            }}
            className="flex flex-col items-center text-center group">
            
              <div className="w-40 h-40 rounded-full bg-bravus-black border-2 border-bravus-gold/30 flex items-center justify-center mb-6 group-hover:border-bravus-gold group-hover:shadow-[0_0_20px_rgba(197,165,90,0.2)] transition-all duration-300 relative overflow-hidden">
                <span className="text-5xl font-serif text-bravus-gold/50 group-hover:text-bravus-gold transition-colors">
                  {barber.initials}
                </span>
                {/* Subtle barber pole accent on hover */}
                <div className="absolute bottom-0 w-full h-1 bg-gradient-to-r from-bravus-red via-white to-bravus-blue opacity-0 group-hover:opacity-50 transition-opacity"></div>
              </div>
              <h3 className="text-2xl font-serif text-bravus-cream mb-1">
                {barber.name}
              </h3>
              <p className="text-bravus-gold text-sm font-medium uppercase tracking-wider mb-4">
                {barber.specialty}
              </p>
              <p className="text-bravus-cream/60 text-sm leading-relaxed max-w-xs">
                {barber.desc}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}