'use client';

import { useState } from 'react';
import Link from 'next/link';
import Logo from '@/components/Logo';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { label: 'Strona główna', href: '/' },
  { label: 'Usługi', href: '/#services' },
  { label: 'Marki', href: '/#brands' },
  { label: 'Partnerzy', href: '/#partners' },
  { label: 'O nas', href: '/#about' },
  { label: 'Kontakt', href: '/kontakt' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className='fixed top-0 z-50 w-full border-b border-slate-800/70 bg-black/70 backdrop-blur-2xl'>
        <div className='mx-auto flex h-[78px] max-w-[1320px] items-center justify-between px-4 sm:px-6 lg:h-[88px]'>
          
          {/* LOGO */}
          <Logo />

          {/* DESKTOP NAV */}
          <ul className='hidden items-center gap-8 lg:flex'>
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className='group relative text-sm font-medium uppercase tracking-[0.22em] text-slate-200 transition duration-300 hover:text-sky-400'
                >
                  {item.label}

                  <span className='absolute -bottom-2 left-0 h-px w-0 bg-sky-400 transition-all duration-300 group-hover:w-full' />
                </Link>
              </li>
            ))}
          </ul>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className='flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-slate-950/70 text-slate-200 backdrop-blur-xl transition-all duration-300 hover:border-sky-500/40 hover:text-sky-400 lg:hidden'
          >
            {isOpen ? (
              <X size={24} strokeWidth={2} />
            ) : (
              <Menu size={24} strokeWidth={2} />
            )}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* OVERLAY */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className='fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden'
              onClick={() => setIsOpen(false)}
            />

            {/* MENU PANEL */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className='fixed left-4 right-4 top-[92px] z-50 overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-950/95 shadow-[0_40px_120px_-40px_rgba(15,23,42,0.95)] backdrop-blur-2xl lg:hidden'
            >
              {/* glow */}
              <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.16),transparent_45%)]' />

              <div className='relative flex flex-col p-4'>
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: index * 0.05,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className='flex items-center justify-between rounded-2xl border border-transparent px-5 py-4 text-sm font-medium uppercase tracking-[0.2em] text-slate-200 transition-all duration-300 hover:border-sky-500/20 hover:bg-slate-900 hover:text-sky-400'
                    >
                      {item.label}

                      <span className='text-sky-400'>
                        →
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;