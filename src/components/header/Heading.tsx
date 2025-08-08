'use client';

import Image from 'next/image';
import headingImage from '../../../public/headingimg.png';
import Button from '../ui/Button';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Heading() {
  const [currentYear, setCurrentYear] = useState<number>(1);
  const targetYear = 25;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentYear((prevYear) => {
        if (prevYear < targetYear) {
          return prevYear + 1;
        } else {
          clearInterval(interval);
          return prevYear;
        }
      });
    }, 50);

    return () => clearInterval(interval);
  }, [targetYear]);

  return (
    <section className='relative flex justify-center items-center w-full min-h-[60vh]'>
      <Image
        src={headingImage}
        alt='Ujęcie koła mercedesa z boku na czarno białym tle'
        fill
        className='object-cover object-center w-full h-full rounded-none'
        quality={100}
        priority
        style={{ zIndex: 1 }}
      />
      <div className='absolute inset-0'></div>
      <motion.div
        className='absolute z-10 w-full flex flex-col items-center justify-start'
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        style={{ height: '100%' }}
      >
        <div className='w-full max-w-xs sm:max-w-lg md:max-w-5xl px-4 sm:px-8 md:px-16 mt-28'>
          <h1 className='mb-6 text-left uppercase font-bold text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-gray-300 leading-tight'>
            <span className='block text-transparent bg-gradient-to-r from-blue-700 via-[#21AFFF] to-[#5DC5FF] bg-clip-text'>
              twoje auto
            </span>
            <span className='block'>zasługuje na najlepszą opiekę</span>
          </h1>
          <div className='flex justify-start mb-4'>
            <Button title='umów się' href='/kontakt' />
          </div>
          <div className='mt-6 text-start text-lg sm:text-2xl md:text-3xl text-gray-300'>
            <p className='text-4xl sm:text-5xl md:text-6xl font-bold'>{`${currentYear}+`}</p>
            <p>lat doświadczenia</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
