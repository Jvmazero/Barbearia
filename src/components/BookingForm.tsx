import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckIcon,
  CalendarIcon,
  ClockIcon,
  UserIcon,
  ScissorsIcon,
  ChevronRightIcon,
  ChevronLeftIcon } from
'lucide-react';
// Data
const services = [
{
  id: 's1',
  name: 'Corte de Cabelo',
  price: 'R$ 45',
  duration: '45 min'
},
{
  id: 's2',
  name: 'Barba',
  price: 'R$ 35',
  duration: '30 min'
},
{
  id: 's3',
  name: 'Corte + Barba',
  price: 'R$ 70',
  duration: '1h 15min'
},
{
  id: 's4',
  name: 'Degradê',
  price: 'R$ 50',
  duration: '45 min'
},
{
  id: 's5',
  name: 'Sobrancelha',
  price: 'R$ 20',
  duration: '15 min'
},
{
  id: 's6',
  name: 'Hidratação',
  price: 'R$ 40',
  duration: '30 min'
}];

const barbers = [
{
  id: 'b1',
  name: 'Lucas',
  specialty: 'Especialista em Degradê',
  initials: 'L'
},
{
  id: 'b2',
  name: 'Rafael',
  specialty: 'Barba e Corte Clássico',
  initials: 'R'
},
{
  id: 'b3',
  name: 'Diego',
  specialty: 'Cortes Modernos',
  initials: 'D'
}];

const timeSlots = [
'09:00',
'09:30',
'10:00',
'10:30',
'11:00',
'11:30',
'13:00',
'13:30',
'14:00',
'14:30',
'15:00',
'15:30',
'16:00',
'16:30',
'17:00',
'17:30',
'18:00',
'18:30',
'19:00'];

// Helper to generate next 14 days
const generateDates = () => {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 14; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    // Skip Sundays (0)
    if (date.getDay() !== 0) {
      dates.push(date);
    }
  }
  return dates;
};
const availableDates = generateDates();
const formatDayName = (date: Date) => {
  const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  return days[date.getDay()];
};
const formatMonth = (date: Date) => {
  const months = [
  'Jan',
  'Fev',
  'Mar',
  'Abr',
  'Mai',
  'Jun',
  'Jul',
  'Ago',
  'Set',
  'Out',
  'Nov',
  'Dez'];

  return months[date.getMonth()];
};
export function BookingForm() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [userInfo, setUserInfo] = useState({
    name: '',
    phone: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleNext = () => setStep((prev) => Math.min(prev + 1, 6));
  const handleBack = () => setStep((prev) => Math.max(prev - 1, 1));
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(6); // Success step
    }, 1500);
  };
  const isStepValid = () => {
    switch (step) {
      case 1:
        return selectedService !== null;
      case 2:
        return selectedBarber !== null;
      case 3:
        return selectedDate !== null && selectedTime !== null;
      case 4:
        return userInfo.name.trim() !== '' && userInfo.phone.trim().length >= 10;
      default:
        return true;
    }
  };
  const getServiceDetails = () => services.find((s) => s.id === selectedService);
  const getBarberDetails = () => barbers.find((b) => b.id === selectedBarber);
  const renderStepIndicator = () => {
    const steps = ['Serviço', 'Barbeiro', 'Data/Hora', 'Dados', 'Confirmar'];
    return (
      <div className="flex justify-between items-center mb-8 relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-bravus-charcoal z-0"></div>
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-bravus-gold z-0 transition-all duration-500"
          style={{
            width: `${(Math.min(step, 5) - 1) / 4 * 100}%`
          }}>
        </div>

        {steps.map((label, index) => {
          const stepNum = index + 1;
          const isActive = step >= stepNum;
          const isCurrent = step === stepNum;
          return (
            <div
              key={label}
              className="relative z-10 flex flex-col items-center">
              
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-300 ${isActive ? 'bg-bravus-gold text-bravus-black' : 'bg-bravus-charcoal text-bravus-cream/50 border border-bravus-gold/20'} ${isCurrent ? 'ring-4 ring-bravus-gold/20' : ''}`}>
                
                {step > stepNum ? <CheckIcon size={16} /> : stepNum}
              </div>
              <span
                className={`text-xs mt-2 hidden sm:block ${isActive ? 'text-bravus-gold' : 'text-bravus-cream/50'}`}>
                
                {label}
              </span>
            </div>);

        })}
      </div>);

  };
  return (
    <section id="agendar" className="py-24 bg-bravus-black relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif text-bravus-cream mb-4">
            Agende seu Horário
          </h2>
          <p className="text-bravus-cream/70">
            Reserve seu momento de cuidado em poucos passos.
          </p>
        </div>

        <div className="bg-[#111111] border border-bravus-gold/20 rounded-lg p-6 md:p-10 shadow-2xl">
          {step < 6 && renderStepIndicator()}

          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              {/* STEP 1: SERVICE */}
              {step === 1 &&
              <motion.div
                key="step1"
                initial={{
                  opacity: 0,
                  x: 20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                exit={{
                  opacity: 0,
                  x: -20
                }}
                className="space-y-6">
                
                  <h3 className="text-xl font-serif text-bravus-cream flex items-center gap-2">
                    <ScissorsIcon className="text-bravus-gold" size={20} />
                    Escolha o Serviço
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {services.map((service) =>
                  <button
                    key={service.id}
                    onClick={() => setSelectedService(service.id)}
                    className={`text-left p-4 rounded-md border transition-all duration-200 ${selectedService === service.id ? 'bg-bravus-gold/10 border-bravus-gold' : 'bg-bravus-charcoal border-bravus-gold/10 hover:border-bravus-gold/50'}`}>
                    
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-bravus-cream">
                            {service.name}
                          </span>
                          <span className="text-bravus-gold font-semibold">
                            {service.price}
                          </span>
                        </div>
                        <span className="text-sm text-bravus-cream/50 flex items-center gap-1">
                          <ClockIcon size={14} /> {service.duration}
                        </span>
                      </button>
                  )}
                  </div>
                </motion.div>
              }

              {/* STEP 2: BARBER */}
              {step === 2 &&
              <motion.div
                key="step2"
                initial={{
                  opacity: 0,
                  x: 20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                exit={{
                  opacity: 0,
                  x: -20
                }}
                className="space-y-6">
                
                  <h3 className="text-xl font-serif text-bravus-cream flex items-center gap-2">
                    <UserIcon className="text-bravus-gold" size={20} />
                    Escolha o Barbeiro
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {barbers.map((barber) =>
                  <button
                    key={barber.id}
                    onClick={() => setSelectedBarber(barber.id)}
                    className={`flex flex-col items-center p-6 rounded-md border transition-all duration-200 ${selectedBarber === barber.id ? 'bg-bravus-gold/10 border-bravus-gold' : 'bg-bravus-charcoal border-bravus-gold/10 hover:border-bravus-gold/50'}`}>
                    
                        <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-serif mb-3 transition-colors ${selectedBarber === barber.id ? 'bg-bravus-gold text-bravus-black' : 'bg-bravus-black text-bravus-gold border border-bravus-gold/30'}`}>
                      
                          {barber.initials}
                        </div>
                        <span className="font-bold text-bravus-cream">
                          {barber.name}
                        </span>
                        <span className="text-xs text-bravus-cream/50 text-center mt-1">
                          {barber.specialty}
                        </span>
                      </button>
                  )}
                  </div>
                </motion.div>
              }

              {/* STEP 3: DATE & TIME */}
              {step === 3 &&
              <motion.div
                key="step3"
                initial={{
                  opacity: 0,
                  x: 20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                exit={{
                  opacity: 0,
                  x: -20
                }}
                className="space-y-8">
                
                  <div>
                    <h3 className="text-xl font-serif text-bravus-cream flex items-center gap-2 mb-4">
                      <CalendarIcon className="text-bravus-gold" size={20} />
                      Escolha a Data
                    </h3>
                    <div
                    className="flex overflow-x-auto pb-4 gap-3 snap-x hide-scrollbar"
                    style={{
                      scrollbarWidth: 'none'
                    }}>
                    
                      {availableDates.map((date, i) => {
                      const isSelected =
                      selectedDate?.toDateString() === date.toDateString();
                      return (
                        <button
                          key={i}
                          onClick={() => setSelectedDate(date)}
                          className={`snap-start flex-shrink-0 flex flex-col items-center justify-center w-20 h-24 rounded-md border transition-all duration-200 ${isSelected ? 'bg-bravus-gold text-bravus-black border-bravus-gold' : 'bg-bravus-charcoal text-bravus-cream border-bravus-gold/10 hover:border-bravus-gold/50'}`}>
                          
                            <span
                            className={`text-xs uppercase font-medium ${isSelected ? 'text-bravus-black/70' : 'text-bravus-cream/50'}`}>
                            
                              {formatMonth(date)}
                            </span>
                            <span className="text-2xl font-bold my-1">
                              {date.getDate()}
                            </span>
                            <span
                            className={`text-xs ${isSelected ? 'text-bravus-black/70' : 'text-bravus-cream/50'}`}>
                            
                              {formatDayName(date)}
                            </span>
                          </button>);

                    })}
                    </div>
                  </div>

                  {selectedDate &&
                <motion.div
                  initial={{
                    opacity: 0,
                    height: 0
                  }}
                  animate={{
                    opacity: 1,
                    height: 'auto'
                  }}>
                  
                      <h3 className="text-xl font-serif text-bravus-cream flex items-center gap-2 mb-4">
                        <ClockIcon className="text-bravus-gold" size={20} />
                        Escolha o Horário
                      </h3>
                      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                        {timeSlots.map((time) =>
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`py-2 rounded-md border text-sm font-medium transition-all duration-200 ${selectedTime === time ? 'bg-bravus-gold text-bravus-black border-bravus-gold' : 'bg-bravus-charcoal text-bravus-cream border-bravus-gold/10 hover:border-bravus-gold/50'}`}>
                      
                            {time}
                          </button>
                    )}
                      </div>
                    </motion.div>
                }
                </motion.div>
              }

              {/* STEP 4: USER INFO */}
              {step === 4 &&
              <motion.div
                key="step4"
                initial={{
                  opacity: 0,
                  x: 20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                exit={{
                  opacity: 0,
                  x: -20
                }}
                className="space-y-6 max-w-md mx-auto">
                
                  <h3 className="text-xl font-serif text-bravus-cream text-center mb-6">
                    Seus Dados
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label
                      htmlFor="name"
                      className="block text-sm font-medium text-bravus-cream/70 mb-1">
                      
                        Nome Completo
                      </label>
                      <input
                      type="text"
                      id="name"
                      value={userInfo.name}
                      onChange={(e) =>
                      setUserInfo({
                        ...userInfo,
                        name: e.target.value
                      })
                      }
                      className="w-full bg-bravus-charcoal border border-bravus-gold/20 rounded-md px-4 py-3 text-bravus-cream focus:outline-none focus:border-bravus-gold focus:ring-1 focus:ring-bravus-gold transition-colors"
                      placeholder="Ex: João Silva" />
                    
                    </div>
                    <div>
                      <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-bravus-cream/70 mb-1">
                      
                        WhatsApp
                      </label>
                      <input
                      type="tel"
                      id="phone"
                      value={userInfo.phone}
                      onChange={(e) =>
                      setUserInfo({
                        ...userInfo,
                        phone: e.target.value
                      })
                      }
                      className="w-full bg-bravus-charcoal border border-bravus-gold/20 rounded-md px-4 py-3 text-bravus-cream focus:outline-none focus:border-bravus-gold focus:ring-1 focus:ring-bravus-gold transition-colors"
                      placeholder="(00) 00000-0000" />
                    
                    </div>
                  </div>
                </motion.div>
              }

              {/* STEP 5: CONFIRMATION */}
              {step === 5 &&
              <motion.div
                key="step5"
                initial={{
                  opacity: 0,
                  x: 20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                exit={{
                  opacity: 0,
                  x: -20
                }}
                className="space-y-6">
                
                  <h3 className="text-2xl font-serif text-bravus-gold text-center mb-6">
                    Resumo do Agendamento
                  </h3>

                  <div className="bg-bravus-charcoal border border-bravus-gold/20 rounded-lg p-6 space-y-4 max-w-md mx-auto">
                    <div className="flex justify-between items-center border-b border-bravus-gold/10 pb-4">
                      <div>
                        <p className="text-sm text-bravus-cream/50">Serviço</p>
                        <p className="font-bold text-bravus-cream text-lg">
                          {getServiceDetails()?.name}
                        </p>
                      </div>
                      <p className="font-bold text-bravus-gold text-xl">
                        {getServiceDetails()?.price}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-b border-bravus-gold/10 pb-4">
                      <div>
                        <p className="text-sm text-bravus-cream/50">Barbeiro</p>
                        <p className="font-medium text-bravus-cream flex items-center gap-2">
                          <UserIcon size={16} className="text-bravus-gold" />
                          {getBarberDetails()?.name}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-bravus-cream/50">
                          Data e Hora
                        </p>
                        <p className="font-medium text-bravus-cream flex items-center gap-2">
                          <CalendarIcon
                          size={16}
                          className="text-bravus-gold" />
                        
                          {selectedDate?.toLocaleDateString('pt-BR')} às{' '}
                          {selectedTime}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-bravus-cream/50">Cliente</p>
                      <p className="font-medium text-bravus-cream">
                        {userInfo.name}
                      </p>
                      <p className="text-sm text-bravus-cream/70">
                        {userInfo.phone}
                      </p>
                    </div>
                  </div>
                </motion.div>
              }

              {/* STEP 6: SUCCESS */}
              {step === 6 &&
              <motion.div
                key="step6"
                initial={{
                  opacity: 0,
                  scale: 0.9
                }}
                animate={{
                  opacity: 1,
                  scale: 1
                }}
                className="flex flex-col items-center justify-center text-center py-12 space-y-6">
                
                  <div className="w-24 h-24 bg-bravus-gold/20 rounded-full flex items-center justify-center mb-4">
                    <motion.div
                    initial={{
                      scale: 0
                    }}
                    animate={{
                      scale: 1
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 200,
                      delay: 0.2
                    }}
                    className="w-16 h-16 bg-bravus-gold rounded-full flex items-center justify-center text-bravus-black">
                    
                      <CheckIcon size={32} strokeWidth={3} />
                    </motion.div>
                  </div>
                  <h3 className="text-3xl font-serif text-bravus-cream">
                    Agendamento Confirmado!
                  </h3>
                  <p className="text-bravus-cream/70 max-w-md">
                    Olá {userInfo.name.split(' ')[0]}, seu horário com{' '}
                    {getBarberDetails()?.name} para{' '}
                    {selectedDate?.toLocaleDateString('pt-BR')} às{' '}
                    {selectedTime} foi reservado com sucesso.
                  </p>
                  <p className="text-sm text-bravus-gold mt-4">
                    Te enviamos uma mensagem no WhatsApp com os detalhes.
                  </p>
                  <button
                  onClick={() => {
                    setStep(1);
                    setSelectedService(null);
                    setSelectedBarber(null);
                    setSelectedDate(null);
                    setSelectedTime(null);
                    setUserInfo({
                      name: '',
                      phone: ''
                    });
                  }}
                  className="mt-8 px-6 py-3 border border-bravus-gold text-bravus-gold rounded-sm hover:bg-bravus-gold hover:text-bravus-black transition-colors uppercase tracking-wider text-sm font-bold">
                  
                    Fazer novo agendamento
                  </button>
                </motion.div>
              }
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          {step < 6 &&
          <div className="mt-8 pt-6 border-t border-bravus-gold/10 flex justify-between items-center">
              {
            step > 1 ?
            <button
              onClick={handleBack}
              className="flex items-center text-bravus-cream/70 hover:text-bravus-gold transition-colors">
              
                    <ChevronLeftIcon size={20} className="mr-1" /> Voltar
                  </button> :

            <div></div>
            // Spacer
            }

              {step < 5 ?
            <button
              onClick={handleNext}
              disabled={!isStepValid()}
              className={`flex items-center px-6 py-3 rounded-sm font-bold uppercase tracking-wider text-sm transition-all ${isStepValid() ? 'bg-bravus-gold text-bravus-black hover:bg-bravus-goldLight' : 'bg-bravus-charcoal text-bravus-cream/30 cursor-not-allowed border border-bravus-gold/10'}`}>
              
                  Próximo <ChevronRightIcon size={20} className="ml-1" />
                </button> :

            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex items-center px-8 py-3 bg-bravus-gold text-bravus-black rounded-sm font-bold uppercase tracking-wider text-sm hover:bg-bravus-goldLight transition-all hover:shadow-[0_0_15px_rgba(197,165,90,0.4)] disabled:opacity-70 disabled:cursor-not-allowed">
              
                  {isSubmitting ? 'Confirmando...' : 'Confirmar Agendamento'}
                </button>
            }
            </div>
          }
        </div>
      </div>
    </section>);

}