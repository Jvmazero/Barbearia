import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Barbers } from './components/Barbers';
import { BookingForm } from './components/BookingForm';
import { Footer } from './components/Footer';
export function App() {
  return (
    <div className="min-h-screen bg-bravus-black text-bravus-cream font-sans selection:bg-bravus-gold selection:text-bravus-black">
      <Header />

      <main>
        <Hero />
        <Services />
        <Barbers />
        <BookingForm />
      </main>

      <Footer />
    </div>);

}