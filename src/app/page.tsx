import Heading from '@/components/header/Heading';
import OfferSection from '@/components/offer/OfferSection';
import CarSection from '@/components/car-section/CarSection';
import ServicesSection from '@/components/offer/Services';
import OpenHours from '@/components/open-hours/OpenHours';
import PartnersBanner from '@/components/Partners';

export default function Home() {
  return (
    <>
      <Heading />
      <OpenHours />
      <main className='flex h-full flex-col items-center justify-between p-8 md:py-24 md:px-36 lg:px-52'>
        <ServicesSection />
        <CarSection />
      </main>
      <PartnersBanner />
      <section className='flex h-full flex-col items-center justify-between p-8 md:py-24 md:px-36 lg:px-52'>
        <OfferSection />
      </section>
    </>
  );
}
