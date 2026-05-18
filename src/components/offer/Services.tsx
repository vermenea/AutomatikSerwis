'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import serviceImage from '../../../public/image.png';
import { CheckCircle2 } from 'lucide-react';
import Button from '../ui/Button';
import { ChildrenProps } from '@/util/types';

const ListItem = ({ children }: ChildrenProps) => (
  <motion.li
    className='group flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/40 px-5 py-4 transition-all duration-300 hover:translate-x-1 hover:border-sky-500/40 hover:bg-slate-900'
    initial={{ opacity: 0, x: -18 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.55, ease: 'easeOut' }}
  >
    <div className='flex h-11 w-11 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/10'>
      <CheckCircle2
        size={22}
        strokeWidth={1.8}
        className='text-sky-400 transition-transform duration-300 group-hover:scale-110'
      />
    </div>

    <span className='text-base font-medium text-slate-200 sm:text-lg'>
      {children}
    </span>
  </motion.li>
);

export default function ServicesSection() {
  return (
    <motion.section
      id='services'
      className='relative overflow-hidden bg-black py-20 sm:py-24 lg:py-32'
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.75, ease: 'easeOut' }}
    >
      {/* Background glow */}
      <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.12),transparent_35%)]' />

      <div className='relative mx-auto grid max-w-[1280px] gap-14 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center'>
        {/* LEFT CONTENT */}
        <div className='space-y-10'>
          <div className='space-y-5'>
            <p className='text-sm uppercase tracking-[0.3em] text-sky-400'>
              Nasze usługi
            </p>

            <h2 className='max-w-xl text-4xl font-semibold leading-tight text-white sm:text-5xl'>
              Szeroki zakres napraw
            </h2>

            <p className='max-w-2xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8'>
              Zajmujemy się kompleksową mechaniką samochodową,
              diagnostyką komputerową oraz profesjonalnym serwisem
              eksploatacyjnym wszystkich marek.
            </p>
          </div>

          {/* LIST */}
          <ul className='grid gap-4'>
            <ListItem>Wymiana oleju i filtrów</ListItem>
            <ListItem>Naprawa skrzyń automatycznych</ListItem>
            <ListItem>Elektryka samochodowa</ListItem>
            <ListItem>Diagnostyka komputerowa</ListItem>
            <ListItem>Wulkanizacja i serwis opon</ListItem>
          </ul>

          <div className='pt-2'>
            <Button
              title='Zapytaj o usługę'
              href='/kontakt'
            />
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className='relative'>
          {/* Glow */}
          <div className='absolute -inset-6 rounded-[3rem] bg-sky-500/10 blur-3xl' />

          {/* Main card */}
          <div className='group relative overflow-hidden rounded-[2.5rem] border border-slate-800 bg-slate-950 shadow-[0_40px_120px_-40px_rgba(15,23,42,0.9)]'>
            {/* Decorative border glow */}
            <div className='absolute inset-0 rounded-[2.5rem] border border-sky-500/10' />

            {/* Background image */}
            <div className='relative min-h-[760px] w-full overflow-hidden sm:h-[620px]'>
              <Image
                src={serviceImage}
                alt='Mechanika samochodowa'
                fill
                className='object-cover opacity-80 transition-transform duration-700 group-hover:scale-105'
              />

              {/* Dark overlay */}
              <div className='absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent' />

              {/* Blue overlay */}
              <div className='absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(37,99,235,0.25),transparent_45%)]' />
            </div>

            {/* Floating content */}
            <div className='absolute left-0 top-0 flex h-full w-full flex-col justify-center p-8 sm:max-w-lg sm:p-14'>
              <div className='inline-flex w-fit items-center rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-sky-400 backdrop-blur-xl sm:text-sm'>
                Szybkie naprawy
              </div>

              <h3 className='mt-6 max-w-[320px] text-3xl font-bold leading-[1.05] tracking-[-0.04em] text-white sm:mt-8 sm:max-w-md sm:text-4xl lg:text-5xl'>
                Kompleksowa obsługa i najlepsze rezultaty
              </h3>

              <p className='mt-5 max-w-[320px] text-base leading-7 text-slate-300 sm:mt-6 sm:max-w-md sm:text-lg sm:leading-8'>
                Zadbamy o Twój samochód od diagnostyki po końcowy
                serwis, wykorzystując nowoczesny sprzęt i doświadczenie.
              </p>

              {/* Stats */}
              <div className='mt-8 flex flex-col gap-4 sm:mt-10 sm:flex-row sm:gap-6'>
                <div className='rounded-2xl border border-slate-700 bg-black/40 px-5 py-4 backdrop-blur-xl'>
                  <p className='text-3xl font-bold text-white'>
                    25+
                  </p>

                  <p className='text-sm text-slate-400'>
                    lat doświadczenia
                  </p>
                </div>

                <div className='rounded-2xl border border-slate-700 bg-black/40 px-5 py-4 backdrop-blur-xl'>
                  <p className='text-3xl font-bold text-white'>
                    100%
                  </p>

                  <p className='text-sm text-slate-400'>
                    zaangażowania
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}