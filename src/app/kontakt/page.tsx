'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, Clock3, MapPin, ArrowRight } from 'lucide-react';

export default function ContactPage() {
  return (
    <main className='relative overflow-hidden bg-black px-4 py-12 text-slate-200 sm:px-6 lg:px-20 lg:py-24'>
      {/* Background glow */}
      <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.12),transparent_35%)]' />

      <div className='relative mx-auto max-w-[1400px]'>
        {/* HEADER */}
        <div className='mb-12 mt-20 text-center sm:mb-20 sm:mt-20'>
          <p className='mb-2 text-xs uppercase tracking-[0.3em] text-sky-400 sm:mb-4'>
            Kontakt
          </p>

          <h1 className='text-3xl font-semibold text-white sm:text-5xl lg:text-6xl'>
            Skontaktuj się z nami
          </h1>

          <p className='mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-400 sm:mt-6 sm:text-lg sm:leading-8'>
            Potrzebujesz szybkiej diagnostyki lub wyceny naprawy? Napisz lub
            zadzwoń, odpowiemy tak szybko, jak to możliwe.
          </p>
        </div>

        {/* TOP SECTION */}
        <section className='mx-auto grid max-w-[1200px] gap-6 grid-cols-1 lg:gap-10 lg:grid-cols-[420px_1fr] lg:items-start'>
          {/* LEFT CONTACT INFO */}
          <motion.div
            className='space-y-5 w-full sm:space-y-8'
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            {/* INFO CARD */}
            <div className='rounded-2xl border border-slate-800 bg-slate-950/80 p-5 shadow-[0_30px_100px_-40px_rgba(15,23,42,0.8)] sm:rounded-[2rem] sm:p-8'>
              <h2 className='text-2xl font-semibold text-white sm:text-3xl'>
                Dane kontaktowe
              </h2>

              <p className='mt-3 text-sm leading-6 text-slate-400 sm:mt-4 sm:text-base sm:leading-7'>
                Jesteśmy dostępni od poniedziałku do piątku. Skontaktuj się z
                nami telefonicznie lub mailowo.
              </p>

              <div className='mt-7 space-y-4 sm:mt-10 sm:space-y-5'>
                {/* PHONE */}
                <div className='flex items-start gap-3 rounded-xl border border-slate-800 bg-black/40 p-4 transition-all duration-300 hover:border-sky-500/30 sm:rounded-2xl sm:gap-4 sm:p-5'>
                  <div className='flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 sm:h-12 sm:w-12 sm:rounded-xl'>
                    <Phone size={20} className='sm:block hidden' />
                    <Phone size={18} className='sm:hidden' />
                  </div>

                  <div className='min-w-0'>
                    <p className='text-xs uppercase tracking-[0.18em] text-slate-500'>
                      Telefon
                    </p>

                    <p className='mt-1 text-base font-medium text-white sm:text-lg'>
                      +48 604 693 207
                    </p>
                  </div>
                </div>

                {/* EMAIL */}
                <div className='flex items-start gap-3 rounded-xl border border-slate-800 bg-black/40 p-4 transition-all duration-300 hover:border-sky-500/30 sm:rounded-2xl sm:gap-4 sm:p-5'>
                  <div className='flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 sm:h-12 sm:w-12 sm:rounded-xl'>
                    <Mail size={20} className='sm:block hidden' />
                    <Mail size={18} className='sm:hidden' />
                  </div>

                  <div className='min-w-0'>
                    <p className='text-xs uppercase tracking-[0.18em] text-slate-500'>
                      E-mail
                    </p>

                    <p className='mt-1 truncate text-base font-medium text-white sm:text-lg'>
                      automatikserwis@wp.pl
                    </p>
                  </div>
                </div>

                {/* HOURS */}
                <div className='flex items-start gap-3 rounded-xl border border-slate-800 bg-black/40 p-4 transition-all duration-300 hover:border-sky-500/30 sm:rounded-2xl sm:gap-4 sm:p-5'>
                  <div className='flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 sm:h-12 sm:w-12 sm:rounded-xl'>
                    <Clock3 size={20} className='sm:block hidden' />
                    <Clock3 size={18} className='sm:hidden' />
                  </div>

                  <div>
                    <p className='text-xs uppercase tracking-[0.18em] text-slate-500'>
                      Godziny otwarcia
                    </p>

                    <p className='mt-1 text-base font-medium text-white sm:text-lg'>
                      Pon - Pt: 8:00 – 17:00
                    </p>
                  </div>
                </div>

                {/* ADDRESS */}
                <div className='flex items-start gap-3 rounded-xl border border-slate-800 bg-black/40 p-4 transition-all duration-300 hover:border-sky-500/30 sm:rounded-2xl sm:gap-4 sm:p-5'>
                  <div className='flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 sm:h-12 sm:w-12 sm:rounded-xl'>
                    <MapPin size={20} className='sm:block hidden' />
                    <MapPin size={18} className='sm:hidden' />
                  </div>

                  <div>
                    <p className='text-xs uppercase tracking-[0.18em] text-slate-500'>
                      Adres
                    </p>

                    <p className='mt-1 text-base font-medium text-white sm:text-lg'>
                      ul. Gdyńska 2
                    </p>

                    <p className='text-xs text-slate-400 sm:text-sm'>
                      81-198 Mosty
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT FORM */}
          <motion.div
            className='h-fit w-full rounded-2xl border border-slate-800 bg-slate-950/80 p-5 shadow-[0_30px_100px_-40px_rgba(15,23,42,0.8)] sm:rounded-[2.5rem] sm:p-6 lg:p-10'
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <div className='mb-6 sm:mb-8'>
              <p className='text-xs uppercase tracking-[0.25em] text-sky-400 sm:text-sm'>
                Formularz kontaktowy
              </p>

              <h2 className='mt-2 text-2xl font-semibold text-white sm:mt-4 sm:text-3xl lg:text-4xl'>
                Napisz do nas
              </h2>

              <p className='mt-2 max-w-xl text-xs leading-6 text-slate-400 sm:mt-4 sm:text-sm sm:leading-7'>
                Opisz problem z samochodem lub zapytaj o usługę. Odpowiemy
                możliwie najszybciej.
              </p>
            </div>

            <form className='space-y-4 sm:space-y-6'>
              <div className='grid gap-4 grid-cols-1 sm:gap-6 sm:grid-cols-2'>
                {/* NAME */}
                <label className='flex flex-col gap-2 sm:gap-3'>
                  <span className='text-xs uppercase tracking-[0.15em] text-slate-400'>
                    Imię
                  </span>

                  <input
                    type='text'
                    placeholder='Twoje imię'
                    className='h-12 rounded-lg border border-slate-700 bg-black/40 px-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-slate-500 focus:border-sky-500 focus:bg-slate-900 sm:h-14 sm:rounded-2xl sm:px-5 sm:text-base'
                  />
                </label>

                {/* EMAIL */}
                <label className='flex flex-col gap-2 sm:gap-3'>
                  <span className='text-xs uppercase tracking-[0.15em] text-slate-400'>
                    E-mail
                  </span>

                  <input
                    type='email'
                    placeholder='twoj@email.com'
                    className='h-12 rounded-lg border border-slate-700 bg-black/40 px-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-slate-500 focus:border-sky-500 focus:bg-slate-900 sm:h-14 sm:rounded-2xl sm:px-5 sm:text-base'
                  />
                </label>
              </div>

              {/* MESSAGE */}
              <label className='flex flex-col gap-2 sm:gap-3'>
                <span className='text-xs uppercase tracking-[0.15em] text-slate-400'>
                  Wiadomość
                </span>

                <textarea
                  placeholder='Napisz wiadomość...'
                  className='min-h-[120px] rounded-lg border border-slate-700 bg-black/40 px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-slate-500 focus:border-sky-500 focus:bg-slate-900 sm:min-h-[140px] sm:rounded-[2rem] sm:px-5 sm:py-4 sm:text-base'
                />
              </label>

              {/* BUTTON */}
              <button
                type='submit'
                className='group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-medium text-white shadow-[0_20px_50px_-15px_rgba(14,165,233,0.45)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_30px_60px_-15px_rgba(14,165,233,0.6)] sm:w-auto sm:rounded-2xl sm:px-8 sm:py-4 sm:text-lg'
              >
                Wyślij wiadomość
                <ArrowRight
                  size={18}
                  className='transition-transform duration-300 group-hover:translate-x-1 sm:size-5'
                />
              </button>
            </form>
            <p className='mt-4 max-w-xl text-[0.8rem] leading-6 text-slate-500'>
              Wysyłając formularz kontaktowy, wyrażasz zgodę na przetwarzanie
              podanych danych osobowych w celu udzielenia odpowiedzi na
              przesłane zapytanie. Dane nie będą udostępniane podmiotom trzecim
              i będą przechowywane wyłącznie przez okres niezbędny do realizacji
              kontaktu.
            </p>
          </motion.div>
        </section>

        {/* MAP */}
        <section className='mx-auto mt-16 max-w-[1200px] sm:mt-24'>
          <div className='mb-6 sm:mb-8'>
            <p className='text-xs uppercase tracking-[0.25em] text-sky-400 sm:text-sm'>
              Lokalizacja
            </p>

            <h2 className='mt-2 text-2xl font-semibold text-white sm:mt-3 sm:text-4xl'>
              Jak do nas trafić
            </h2>
          </div>

          <div className='overflow-hidden rounded-lg border border-slate-800 shadow-[0_30px_100px_-40px_rgba(15,23,42,0.8)] sm:rounded-[2.5rem]'>
            <iframe
              src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2315.53269691614!2d18.535153176804446!3d54.524102272654275!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46fda700be0ef2f7%3A0x2f5e7f4630f31790!2sAutomatik%20Serwis!5e0!3m2!1spl!2spl!4v1718263215571!5m2!1spl!2spl'
              width='100%'
              height='300'
              loading='lazy'
              referrerPolicy='no-referrer-when-downgrade'
              className='w-full grayscale-[0.15] sm:h-[500px]'
            />
          </div>
        </section>
      </div>
    </main>
  );
}
