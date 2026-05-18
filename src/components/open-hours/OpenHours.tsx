'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function OpenHours() {
  return (
    <motion.section
      id='services'
      className='rounded-lg border border-slate-700 bg-slate-950/80 px-4 py-8 shadow-[0_30px_90px_-30px_rgba(15,23,42,0.8)] sm:rounded-2xl sm:px-6 sm:py-10 lg:rounded-[2rem]'
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <div className='grid gap-6 grid-cols-1 sm:gap-8 lg:grid-cols-[0.9fr_0.5fr] lg:items-center'>
        <div className='space-y-3 sm:space-y-4'>
          <p className='text-sky-400 uppercase tracking-[0.2em] text-xs sm:text-sm'>Jesteśmy otwarci</p>
          <h2 className='text-2xl font-semibold text-white sm:text-3xl lg:text-4xl'>Od poniedziałku do piątku</h2>
          <p className='max-w-2xl text-sm leading-6 text-slate-300 sm:text-base sm:leading-7 lg:text-lg'>Zapraszamy do naszego warsztatu na profesjonalną diagnostykę, naprawę automatycznych skrzyń biegów oraz serwis samochodowy.</p>
        </div>

        <div className='flex flex-col gap-3 rounded-lg border border-slate-700 bg-black/70 p-4 text-slate-200 sm:rounded-2xl sm:gap-4 sm:p-6 lg:rounded-[1.5rem]'>
          <div className='flex items-center gap-3'>
            <Image src='/clock.svg' alt='Zegar' width={24} height={24} className='sm:w-7 sm:h-7' />
            <div>
              <p className='text-xs uppercase tracking-[0.2em] text-sky-400 sm:text-sm'>Godziny otwarcia</p>
              <p className='text-base font-semibold sm:text-lg'>8:00 - 17:00</p>
            </div>
          </div>
          <div className='rounded-2xl border border-slate-700 bg-slate-900/90 p-3 text-center sm:rounded-3xl sm:p-4'>
            <p className='text-xs uppercase tracking-[0.2em] text-sky-400 sm:text-sm'>Doświadczenie</p>
            <p className='text-2xl font-semibold text-white sm:text-3xl'>25+ lat</p>
            <p className='text-xs text-slate-400 sm:text-sm'>rzetelnej obsługi</p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
