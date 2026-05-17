import Link from 'next/link';
import Logo from '@/components/Logo';

const navItems = [
  { label: 'Strona główna', href: '#home' },
  { label: 'Usługi', href: '#services' },
  { label: 'Marki', href: '#brands' },
  { label: 'Partnerzy', href: '#partners' },
  { label: 'O nas', href: '#about' },
  { label: 'Kontakt', href: '/kontakt' },
];

const Navbar: React.FC = () => {
  return (
    <nav className='fixed top-0 z-30 w-full bg-black/40 backdrop-blur-xl text-slate-200 px-5 py-3 shadow-xl shadow-black/30'>
      <div className='mx-auto flex max-w-[1320px] items-center justify-between'>
        <Logo />
        <ul className='hidden items-center gap-6 md:flex'>
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className='text-sm uppercase tracking-[0.18em] transition text-slate-200 hover:text-sky-300'
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
