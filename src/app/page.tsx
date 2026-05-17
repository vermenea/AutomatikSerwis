import Heading from '@/components/header/Heading';
import OfferSection from '@/components/offer/OfferSection';
import CarSection from '@/components/car-section/CarSection';
import ServicesSection from '@/components/offer/Services';
import PartnersBanner from '@/components/Partners';

export default function Home() {
  return (
    <main className='bg-black text-slate-200'>
      <Heading />
      <section className='mx-auto max-w-[1320px] px-6 pb-24 pt-12 space-y-24'>
        <ServicesSection />
        <CarSection />
        <PartnersBanner />
        <OfferSection />
      </section>
    </main>
  );
}
