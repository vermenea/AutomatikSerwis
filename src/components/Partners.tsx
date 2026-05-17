import Image from 'next/image';
import ravenol from '../../public/ravenoil.png';
import mercedes from '../../public/mercedes.svg.png';

export default function PartnersBanner() {
  return (
    <section
      id='partners'
      className='relative overflow-hidden border-y border-slate-800 bg-black py-16'
    >
      {/* Background glow */}
      <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.18),transparent_70%)]' />

      {/* Decorative lines */}
      <div className='absolute left-0 top-1/2 hidden h-[2px] w-40 -translate-y-1/2 bg-gradient-to-r from-transparent via-sky-500 to-transparent lg:block' />
      <div className='absolute right-0 top-1/2 hidden h-[2px] w-40 -translate-y-1/2 bg-gradient-to-l from-transparent via-sky-500 to-transparent lg:block' />

      <div className='relative mx-auto flex max-w-[1200px] flex-col items-center justify-center gap-12 px-6'>
        {/* Heading */}
        <div className='text-center'>
          <p className='mb-3 text-sm uppercase tracking-[0.3em] text-sky-400'>
            Partnerzy
          </p>

          <h2 className='text-3xl font-semibold text-white sm:text-4xl'>
            Nasi partnerzy
          </h2>

          <p className='mt-4 max-w-2xl text-slate-400'>
            Współpracujemy wyłącznie ze sprawdzonymi markami premium,
            zapewniając najwyższą jakość części i serwisu.
          </p>
        </div>

        {/* Logos */}
        <div className='flex flex-col items-center justify-center gap-10 sm:flex-row sm:gap-20'>
          {/* Ravenol */}
          <div className='group relative flex h-[110px] w-[260px] items-center justify-center rounded-[2rem] border border-slate-800 bg-slate-950/70 px-8 transition-all duration-300 hover:border-sky-500/40 hover:bg-slate-900'>
            <div className='absolute inset-0 rounded-[2rem] bg-sky-500/5 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100' />

            <Image
              src={ravenol}
              alt='Ravenol logo'
              width={220}
              height={80}
              className='relative object-contain opacity-90 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100'
            />
          </div>

          {/* Mercedes */}
          <div className='group relative flex h-[110px] w-[260px] items-center justify-center rounded-[2rem] border border-slate-800 bg-slate-950/70 px-8 transition-all duration-300 hover:border-sky-500/40 hover:bg-slate-900'>
            <div className='absolute inset-0 rounded-[2rem] bg-sky-500/5 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100' />

            <Image
              src={mercedes}
              alt='Mercedes-Benz logo'
              width={200}
              height={80}
              className='relative object-contain opacity-80 grayscale transition-all duration-300 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0'
            />
          </div>
        </div>

        {/* Bottom subtle accent */}
        <div className='h-px w-full max-w-5xl bg-gradient-to-r from-transparent via-slate-700 to-transparent' />
      </div>
    </section>
  );
}