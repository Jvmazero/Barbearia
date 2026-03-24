import React from 'react';
import { motion } from 'framer-motion';
import { ScissorsIcon } from 'lucide-react';
const services = [
{
  name: 'Corte de Cabelo',
  price: 'R$ 45',
  desc: 'Corte clássico ou moderno na tesoura e máquina, finalizado com produtos premium.'
},
{
  name: 'Barba',
  price: 'R$ 35',
  desc: 'Alinhamento, toalha quente, navalha e hidratação com óleos essenciais.'
},
{
  name: 'Corte + Barba',
  price: 'R$ 70',
  desc: 'O pacote completo para o visual impecável. Economize agendando os dois.'
},
{
  name: 'Degradê',
  price: 'R$ 50',
  desc: 'Fade perfeito, do zero à tesoura, com transição suave e acabamento preciso.'
},
{
  name: 'Sobrancelha',
  price: 'R$ 20',
  desc: 'Limpeza e alinhamento na navalha para um olhar mais marcante.'
},
{
  name: 'Hidratação',
  price: 'R$ 40',
  desc: 'Tratamento profundo para fios ressecados, devolvendo brilho e maciez.'
}];

export function Services() {
  return (
    <section id="servicos" className="py-24 bg-bravus-black relative">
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
          
          <div className="flex justify-center items-center mb-4">
            <div className="h-[1px] w-12 bg-bravus-gold"></div>
            <ScissorsIcon className="mx-4 text-bravus-gold" size={24} />
            <div className="h-[1px] w-12 bg-bravus-gold"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-bravus-cream mb-4">
            Nossos Serviços
          </h2>
          <p className="text-bravus-cream/70 max-w-2xl mx-auto">
            Qualidade impecável e atenção a cada detalhe. Escolha o serviço
            ideal para o seu estilo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) =>
          <motion.div
            key={service.name}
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
              duration: 0.5,
              delay: index * 0.1
            }}
            className="bg-bravus-charcoal border border-bravus-gold/20 p-8 rounded-sm group hover:border-bravus-gold transition-colors duration-300 flex flex-col h-full">
            
              <div className="flex justify-between items-baseline mb-4 border-b border-bravus-gold/10 pb-4 group-hover:border-bravus-gold/30 transition-colors">
                <h3 className="text-xl font-serif text-bravus-cream group-hover:text-bravus-gold transition-colors">
                  {service.name}
                </h3>
                <span className="text-lg font-bold text-bravus-gold">
                  {service.price}
                </span>
              </div>
              <p className="text-bravus-cream/60 text-sm leading-relaxed flex-grow">
                {service.desc}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}