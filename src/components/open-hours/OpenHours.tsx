import Image from 'next/image';

export default function OpenHours() {
  return (
    <section
      id='services'
      className='rounded-[2rem] border border-slate-700 bg-slate-950/80 px-6 py-10 shadow-[0_30px_90px_-30px_rgba(15,23,42,0.8)]'
    >
      <div className='grid gap-8 lg:grid-cols-[0.9fr_0.5fr] lg:items-center'>
        <div className='space-y-4'>
          <p className='text-sky-400 uppercase tracking-[0.2em] text-sm'>Jesteśmy otwarci</p>
          <h2 className='text-3xl font-semibold text-white sm:text-4xl'>Od poniedziałku do piątku</h2>
          <p className='max-w-2xl text-lg text-slate-300'>Zapraszamy do naszego warsztatu na profesjonalną diagnostykę, naprawę automatycznych skrzyń biegów oraz serwis samochodowy.</p>
        </div>

        <div className='flex flex-col gap-4 rounded-[1.5rem] border border-slate-700 bg-black/70 p-6 text-slate-200'>
          <div className='flex items-center gap-3'>
            <Image src='/clock.svg' alt='Zegar' width={28} height={28} />
            <div>
              <p className='text-sm uppercase tracking-[0.2em] text-sky-400'>Godziny otwarcia</p>
              <p className='text-lg font-semibold'>8:00 - 17:00</p>
            </div>
          </div>
          <div className='rounded-3xl border border-slate-700 bg-slate-900/90 p-4 text-center'>
            <p className='text-sm uppercase tracking-[0.2em] text-sky-400'>Doświadczenie</p>
            <p className='text-3xl font-semibold text-white'>25+ lat</p>
            <p className='text-sm text-slate-400'>rzetelnej obsługi</p>
          </div>
        </div>
      </div>
    </section>
  );
}
