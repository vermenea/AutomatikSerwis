import { WrapperProps } from '@/util/types';
import Header from '../header/Header';
import Footer from '../footer/Footer';
import Navbar from '../header/nav/NavBar';
import PageTransition from '../animation/PageTransition';

export default function Wrapper({ children }: WrapperProps) {
  return (
    <>
      <Navbar />
      <section className='bg-black'>
        <Header />
        <PageTransition>{children}</PageTransition>
      </section>
      <Footer />
    </>
  );
}
