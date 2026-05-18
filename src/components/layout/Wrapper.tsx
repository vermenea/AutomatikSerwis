import { WrapperProps } from '@/util/types';
import Footer from '../footer/Footer';
import Navbar from '../header/nav/NavBar';
import PageTransition from '../animation/PageTransition';

export default function Wrapper({ children }: WrapperProps) {
  return (
    <>
      <Navbar />
      <section className='bg-black'>
        <PageTransition>{children}</PageTransition>
      </section>
      <Footer />
    </>
  );
}
