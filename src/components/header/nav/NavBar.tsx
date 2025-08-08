import Link from 'next/link';
import Logo from '@/components/Logo';

const Navbar: React.FC = () => {
  return (
    <nav className='fixed top-0 z-20 w-full bg-black/50 backdrop-blur-md text-gray-300 p-3 font-semibold flex justify-between items-center min-h-[70px] gap-10'>
      <Logo />

      <ul className='flex justify-between items-center gap-15 text-gray-300'>
        <li className='my-4 mx-2'>
          <Link
            href='/kontakt'
            className="no-underline relative text-lg w-fit block after:block after:content-[''] after:absolute after:h-[3px] after:bg-[#49BEFF] after:w-full after:scale-x-0 after:hover:scale-x-100 after:transition after:duration-300 after:origin-left"
          >
            Kontakt
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
