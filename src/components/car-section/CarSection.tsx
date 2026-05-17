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
    <section id='brands' className='rounded-[2rem] border border-slate-800 bg-slate-950/80 px-6 py-12 shadow-[0_20px_80px_-30px_rgba(15,23,42,0.8)]'>
      <div className='max-w-[1240px] mx-auto text-center'>
        <p className='text-sky-400 uppercase tracking-[0.2em] text-sm'>Auta, które naprawiamy</p>
        <h2 className='mt-3 text-3xl font-semibold text-white sm:text-4xl'>Obsługujemy wiele marek</h2>
        <p className='mx-auto mt-4 max-w-2xl text-base text-slate-400 sm:text-lg'>Wykonujemy naprawy i serwis dla samochodów wielu producentów, z naciskiem na jakość i rzetelność obsługi.</p>

        <div className='mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
          {icons.map(({ src, alt }, index) => (
            <div
              key={index}
              className='rounded-3xl border border-slate-700 bg-black/40 p-6 flex items-center justify-center'
            >
              <div className='relative h-20 w-28'>
                <Image
                  src={src}
                  alt={alt}
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className='mt-10 flex flex-col items-center gap-4'>
          <p className='text-md text-slate-300'>Nie widzisz marki swojego samochodu?</p>
          <Button title='Zadzwoń i zapytaj' href='tel:+48604693207' />
        </div>
      </div>
    </section>
  );
}
