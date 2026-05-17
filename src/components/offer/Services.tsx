import Image from 'next/image';
import serviceImage from '../../../public/image.png';
import checkIcon from '../../../public/checkicon.png';
import Button from '../ui/Button';
import { ChildrenProps } from '@/util/types';

const ListItem = ({ children }: ChildrenProps) => (
  <li className='group flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/40 px-5 py-4 transition-all duration-300 hover:border-sky-500/40 hover:bg-slate-900'>
    <div className='flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/10'>
      <Image
        src={checkIcon}
        alt='Check icon'
        width={18}
        height={18}
        className='opacity-90'
      />
    </div>

    <span className='text-base font-medium text-slate-200 sm:text-lg'>
      {children}
    </span>
  </li>
);

export default function ServicesSection() {
  return (
    <section
      id='services'
      className='relative overflow-hidden border-y border-slate-800 bg-black py-24'
    >
      {/* Background glow */}
      <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.12),transparent_35%)]' />

      <div className='relative mx-auto grid max-w-[1280px] gap-14 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center'>
        {/* LEFT CONTENT */}
        <div className='space-y-10'>
          <div className='space-y-5'>
            <p className='text-sm uppercase tracking-[0.3em] text-sky-400'>
              Nasze usługi
            </p>

            <h2 className='max-w-xl text-4xl font-semibold leading-tight text-white sm:text-5xl'>
              Szeroki zakres napraw
            </h2>

            <p className='max-w-2xl text-lg leading-8 text-slate-400'>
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
            <Button title='Zapytaj o usługę' href='/kontakt' />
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
            <div className='relative h-[620px] w-full overflow-hidden'>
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
            <div className='absolute left-0 top-0 flex h-full max-w-lg flex-col justify-center p-10 sm:p-14'>
              <div className='inline-flex w-fit items-center rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm uppercase tracking-[0.2em] text-sky-400 backdrop-blur-xl'>
                Szybkie naprawy
              </div>

              <h3 className='mt-8 text-4xl font-bold leading-tight text-white sm:text-5xl'>
                Kompleksowa obsługa i najlepsze rezultaty
              </h3>

              <p className='mt-6 max-w-md text-lg leading-8 text-slate-300'>
                Zadbamy o Twój samochód od diagnostyki po końcowy
                serwis, wykorzystując nowoczesny sprzęt i doświadczenie.
              </p>

              {/* Stats */}
              <div className='mt-10 flex gap-6'>
                <div className='rounded-2xl border border-slate-700 bg-black/40 px-6 py-4 backdrop-blur-xl'>
                  <p className='text-3xl font-bold text-white'>25+</p>
                  <p className='text-sm text-slate-400'>
                    lat doświadczenia
                  </p>
                </div>

                <div className='rounded-2xl border border-slate-700 bg-black/40 px-6 py-4 backdrop-blur-xl'>
                  <p className='text-3xl font-bold text-white'>100%</p>
                  <p className='text-sm text-slate-400'>
                    zaangażowania
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}