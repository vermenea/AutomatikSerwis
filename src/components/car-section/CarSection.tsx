'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Button from '../ui/Button';

const icons = [
  { src: '/bmw.png', alt: 'BMW' },
  { src: '/mercedes.png', alt: 'Mercedes' },
  { src: '/voklsvagen.png', alt: 'Volkswagen' },
  { src: '/audi.png', alt: 'Audi' },
  { src: '/peugeot.png', alt: 'Peugeot' },
  { src: '/kia.png', alt: 'KIA' },
  { src: '/mitsubishi.png', alt: 'Mitsubishi' },
  { src: '/opel.png', alt: 'Opel' },
];

export default function CarSection() {
  return (
    <motion.section
      id='brands'
      className='rounded-lg border border-slate-800 bg-slate-950/80 px-4 py-8 shadow-[0_20px_80px_-30px_rgba(15,23,42,0.8)] sm:rounded-2xl sm:px-6 sm:py-12 lg:rounded-[2rem]'
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      <div className='max-w-[1240px] mx-auto text-center'>
        <p className='text-sky-400 uppercase tracking-[0.2em] text-xs sm:text-sm'>
          Auta, które naprawiamy
        </p>
        <h2 className='mt-2 text-2xl font-semibold text-white sm:mt-3 sm:text-3xl lg:text-4xl'>
          Obsługujemy wiele marek
        </h2>
        <p className='mx-auto mt-2 max-w-2xl text-xs text-slate-400 sm:mt-4 sm:text-sm lg:text-base lg:leading-7'>
          Wykonujemy naprawy i serwis dla samochodów wielu producentów, z
          naciskiem na jakość i rzetelność obsługi.
        </p>

        <div className='mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-4 lg:mt-10 lg:gap-5'>
          {icons.map(({ src, alt }, index) => (
            <motion.div
              key={index}
              className='group relative flex h-24 w-28 items-center justify-center overflow-hidden rounded-lg border border-slate-800 bg-white p-3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/40 sm:h-28 sm:w-32 sm:p-4 lg:h-[120px] lg:w-[140px] lg:rounded-[1.8rem]'
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: index * 0.05 }}
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <div className='relative h-16 w-24 sm:h-20 sm:w-28'>
                <Image
                  src={src}
                  alt={alt}
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className='mt-6 flex flex-col items-center gap-3 sm:mt-8 sm:gap-4 lg:mt-10'>
          <p className='text-sm text-slate-300 sm:text-base'>
            Nie widzisz marki swojego samochodu?
          </p>
          <Button title='Zadzwoń i zapytaj' href='tel:+48604693207' />
        </div>
      </div>
    </motion.section>
  );
}
