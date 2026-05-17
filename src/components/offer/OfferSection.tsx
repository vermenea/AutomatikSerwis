import Image from 'next/image';
import workshop from '../../../public/workshop.webp';
import Button from '../ui/Button';

export default function OfferSection() {
  return (
    <section id='about' className='rounded-[2rem] border border-slate-800 bg-slate-950/80 px-6 py-12 shadow-[0_30px_90px_-30px_rgba(15,23,42,0.8)]'>
      <div className='mx-auto flex max-w-[1240px] flex-col gap-10 lg:flex-row lg:items-center'>
        <div className='flex-1 space-y-6 text-slate-200'>
          <p className='text-sky-400 uppercase tracking-[0.2em] text-sm'>O nas</p>
          <h2 className='text-4xl font-semibold sm:text-5xl'>Doświadczenie, na które możesz liczyć</h2>
          <p className='text-lg leading-8 text-slate-300'>Od lat dbamy o samochody naszych klientów, łącząc pasję z nowoczesnymi technologiami. Zapewniamy rzetelną obsługę, uczciwe podejście i najwyższą jakość usług.</p>
          <p className='text-lg leading-8 text-slate-400'>Specjalizujemy się w naprawie skrzyń automatycznych, diagnostyce samochodowej oraz serwisie eksploatacyjnym. W naszym warsztacie możesz liczyć na indywidualne podejście i profesjonalne wsparcie.</p>
          <Button title='Dowiedz się więcej' href='/kontakt' />
        </div>

        <div className='flex-1'>
          <div className='overflow-hidden rounded-[2rem] border border-slate-700 shadow-2xl shadow-slate-950/60'>
            <Image
              src={workshop}
              alt='Warsztat'
              quality={85}
              width={720}
              height={520}
              className='h-full w-full object-cover'
            />
          </div>
        </div>
      </div>
    </section>
  );
}
