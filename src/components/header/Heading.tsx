'use client';

import Image from 'next/image';
import Button from '../ui/Button';
import { motion } from 'framer-motion';
import { Clock3 } from 'lucide-react';

export default function Heading() {
  return (
    <section id='home' className='relative overflow-hidden bg-black'>
      {/* BACKGROUND */}
      <div className='absolute inset-0'>
        <Image
          src='/headingimg.png'
          alt='Ujęcie koła mercedesa'
          fill
          priority
          quality={100}
          className='object-cover object-center'
        />

        {/* Dark overlay */}
        <div className='absolute inset-0 bg-black/45' />

        {/* Blue cinematic overlay */}
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.16),transparent_25%),linear-gradient(180deg,rgba(15,23,42,0.12),rgba(0,0,0,0.94))]' />

        {/* Side vignette */}
        <div className='absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/70' />
      </div>

      {/* CONTENT */}
      <motion.div
        className='relative z-10 mx-auto flex min-h-[92vh] max-w-[1320px] items-center justify-center px-4 py-12 text-slate-100 sm:px-6 md:px-10 lg:px-14 lg:py-24'
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        <div className='mt-20 w-full max-w-[1080px]'>
          {/* LEFT SIDE */}
          <div className='flex flex-col justify-center gap-6 items-start '>
            <div className='space-y-6'>
              <h1 className='max-w-[820px] text-4xl font-semibold uppercase leading-[0.92] tracking-[-0.06em] text-white [text-shadow:0_0_40px_rgba(14,165,233,0.08)] sm:text-6xl md:text-7xl lg:text-[108px]'>
                <span className='block bg-gradient-to-r from-sky-400 via-sky-500 to-cyan-300 bg-clip-text font-bold text-transparent'>
                  twoje auto
                </span>

                <span className='block'>zasługuje na</span>

                <span className='block'>najlepszą opiekę</span>
              </h1>

              <p className='max-w-[760px] text-base leading-7 text-slate-300 sm:text-lg sm:leading-8 md:text-xl'>
                Profesjonalny serwis, nowoczesna diagnostyka i doświadczenie, na
                którym możesz polegać.
              </p>
            </div>

            {/* CTA + HOURS */}
            <div className='flex flex-col gap-5 pt-2 sm:flex-row sm:items-center'>
              <Button title='umów się na wizytę' href='/kontakt' />

              {/* HOURS CARD */}
              <div className='relative overflow-hidden rounded-2xl border border-sky-900/40 bg-[rgba(2,6,23,0.78)] px-5 py-4 shadow-[0_20px_60px_-30px_rgba(14,165,233,0.25)] backdrop-blur-2xl'>
                {/* glow */}
                <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.14),transparent_45%)]' />

                <div className='relative z-10 flex items-center gap-4'>
                  {/* ICON */}
                  <div className='flex h-11 w-11 items-center justify-center rounded-full border border-sky-500/20 bg-slate-950/80'>
                    <Clock3
                      size={18}
                      className='text-sky-400'
                      strokeWidth={1.8}
                    />
                  </div>

                  {/* CONTENT */}
                  <div>
                    <p className='text-[10px] uppercase tracking-[0.24em] text-sky-400'>
                      Godziny otwarcia
                    </p>

                    <p className='mt-1 text-lg font-semibold leading-none text-white'>
                      8:00 – 17:00
                    </p>

                    <p className='mt-1 text-xs text-slate-400'>
                      Poniedziałek – Piątek
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
