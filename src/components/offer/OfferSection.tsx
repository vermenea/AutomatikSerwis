import Image from 'next/image';
import workshop from '../../../public/workshop.webp';
import Button from '../ui/Button';

export default function OfferSection() {
  return (
    <section className='flex flex-col items-center justify-center px-4 py-6 bg-black text-gray-300'>
      <div className='w-full max-w-6xl flex flex-col lg:flex-row items-center gap-12'>
        <div className='flex-1 flex flex-col items-start'>
          <h2 className='mb-6 text-4xl font-bold'>O nas</h2>
          <p className='mb-4 text-lg'>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolore
            blanditiis ipsa sint perferendis ratione praesentium accusantium,
            aut recusandae? Accusantium eligendi impedit nihil, delectus ullam
            ab unde tempora quo incidunt eveniet.
          </p>
          <p className='mb-8 text-lg'>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolore
            blanditiis ipsa sint perferendis ratione praesentium accusantium,
            aut recusandae? Accusantium eligendi impedit nihil, delectus ullam
            ab unde tempora quo incidunt eveniet.
          </p>
          <Button title='Umów się' href='/kontakt' />
        </div>

        <div className='flex-1 flex justify-center items-center'>
          <Image
            src={workshop}
            alt='Warsztat'
            quality={85}
            className='rounded-md shadow-lg object-cover'
            width={520}
            height={350}
            style={{
              maxWidth: '100%',
              height: 'auto',
              aspectRatio: '16/10',
            }}
          />
        </div>
      </div>
    </section>
  );
}
