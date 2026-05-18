'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import workshop from '../../../public/workshop.webp';
import Button from '../ui/Button';

export default function OfferSection() {
  return (
    <motion.section
      id='about'
      className='relative overflow-hidden rounded-lg border border-slate-900 bg-gradient-to-br from-slate-950 via-black to-slate-950 px-4 py-12 shadow-[0_40px_120px_-40px_rgba(15,23,42,0.95)] sm:rounded-2xl sm:px-6 sm:py-16 lg:rounded-[3rem] lg:px-6 lg:py-20'
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, ease: 'easeOut' }}
    >
      <div className='absolute -left-20 top-0 h-[400px] w-[400px] rounded-full bg-sky-500/10 blur-3xl' />

      <div className='absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-blue-700/10 blur-3xl' />
      <div className='relative z-10 mx-auto flex max-w-[1280px] flex-col gap-8 lg:flex-row lg:items-center lg:gap-16'>
        <div className='flex-1 space-y-4 text-slate-200 sm:space-y-6'>
          <p className='text-sky-400 uppercase tracking-[0.2em] text-xs sm:text-sm'>
            O nas
          </p>
          <h2 className='text-2xl font-semibold sm:text-3xl md:text-4xl lg:text-5xl'>
            Doświadczenie, na które możesz liczyć
          </h2>
          <p className='text-sm leading-7 text-slate-300 sm:text-base sm:leading-8 lg:text-lg lg:leading-8'>
            Od lat dbamy o samochody naszych klientów, łącząc pasję z
            nowoczesnymi technologiami. Zapewniamy rzetelną obsługę, uczciwe
            podejście i najwyższą jakość usług.
          </p>
          <p className='text-sm leading-7 text-slate-400 sm:text-base sm:leading-8 lg:text-lg lg:leading-8'>
            Specjalizujemy się w naprawie skrzyń automatycznych, diagnostyce
            samochodowej oraz serwisie eksploatacyjnym. W naszym warsztacie
            możesz liczyć na indywidualne podejście i profesjonalne wsparcie.
          </p>
          <Button title='Dowiedz się więcej' href='/kontakt' />
        </div>

        <div className='flex-1'>
          <div className='group relative overflow-hidden rounded-lg border border-slate-800 bg-black shadow-[0_40px_120px_-40px_rgba(15,23,42,0.9)] sm:rounded-2xl lg:rounded-[2.5rem]'>
            <Image
              src={workshop}
              alt='Warsztat'
              quality={85}
              width={720}
              height={520}
              className='h-full w-full object-cover transition-transform duration-700 group-hover:scale-105'
            />
            <div className='absolute inset-0 bg-gradient-to-tr from-sky-500/10 via-transparent to-transparent' />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
