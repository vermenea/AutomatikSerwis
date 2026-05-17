'use client';

import Image from 'next/image';
import Button from '../ui/Button';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Heading() {
  const [currentYear, setCurrentYear] = useState<number>(0);
  const targetYear = 25;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentYear((prevYear) => {
        if (prevYear < targetYear) {
          return prevYear + 1;
        }
        clearInterval(interval);
        return prevYear;
      });
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id='home' className='relative overflow-hidden bg-black'>
      <div className='absolute inset-0'>
        <Image
          src='/headingimg.png'
          alt='Ujęcie koła mercedesa z boku na czarno białym tle'
          fill
          className='object-cover object-center'
          quality={100}
          priority
        />
        <div className='absolute inset-0 bg-black/70' />
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.18),transparent_25%),linear-gradient(180deg,rgba(15,23,42,0.15),rgba(0,0,0,0.92))]' />
      </div>

      <motion.div
        className='relative z-10 mx-auto flex min-h-[92vh] max-w-[1320px] items-center px-6 py-24 text-slate-100 sm:px-10 lg:px-14'
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        <div className='grid w-full gap-10 lg:grid-cols-[1.4fr_0.95fr] lg:items-center'>
          <div className='flex flex-col justify-center gap-8'>
            <div className='inline-flex rounded-full border border-slate-600 bg-slate-950/60 px-5 py-2 text-sm uppercase tracking-[0.32em] text-sky-400 shadow-[0_18px_50px_-30px_rgba(2,12,27,0.7)]'>
              profesjonalny serwis samochodowy
            </div>

            <div className='space-y-6'>
              <h1 className='text-4xl font-black uppercase leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl'>
                <span className='block bg-gradient-to-r from-sky-400 via-[#21AFFF] to-[#5DC5FF] bg-clip-text text-transparent'>twoje auto</span>
                <span className='block'>zasługuje na najlepszą opiekę</span>
              </h1>
              <p className='max-w-2xl text-base text-slate-300 sm:text-lg md:text-xl'>Profesjonalny serwis, nowoczesna diagnostyka i doświadczenie, na którym możesz polegać.</p>
            </div>

            <div className='flex flex-col gap-4 sm:flex-row sm:items-center'>
              <Button title='umów się na wizytę' href='/kontakt' />
              <div className='inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/75 px-5 py-3 text-sm uppercase tracking-[0.18em] text-slate-200 shadow-lg shadow-black/30'>
                25+ lat doświadczenia
              </div>
            </div>
          </div>

          <div className='grid gap-5'>
            <div className='rounded-[2rem] border border-slate-700 bg-slate-950/85 p-6 shadow-2xl shadow-slate-950/70 backdrop-blur-xl'>
              <p className='text-xs uppercase tracking-[0.22em] text-sky-400'>Jesteśmy otwarci</p>
              <h2 className='mt-4 text-2xl font-semibold text-white sm:text-3xl'>Od poniedziałku do piątku</h2>
              <p className='mt-3 text-3xl font-bold text-slate-100'>8:00 - 17:00</p>
              <p className='mt-4 text-sm leading-6 text-slate-400'>Zapraszamy do kontaktu i umawiania wizyt. Szybka obsługa, fachowa pomoc i elastyczne terminy.</p>
            </div>
            <div className='rounded-[2rem] border border-slate-700 bg-slate-950/85 p-6 shadow-2xl shadow-slate-950/70 backdrop-blur-xl'>
              <p className='text-xs uppercase tracking-[0.22em] text-sky-400'>Oferta</p>
              <h2 className='mt-4 text-2xl font-semibold text-white sm:text-3xl'>Naprawa skrzyń automatycznych</h2>
              <p className='mt-4 text-sm leading-6 text-slate-400'>Diagnostyka, serwis i naprawy układów napędowych oraz kompleksowa obsługa samochodów wielu marek.</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
