import Link from 'next/link';
import { ButtonProps } from '@/util/types';

export default function Button({ title, href }: ButtonProps) {
  return (
    <Link
      href={href || '#'}
      className='group inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white shadow-[0_20px_40px_-15px_rgba(14,165,233,0.55)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_30px_60px_-15px_rgba(14,165,233,0.7)]'
    >
      {title}

      <span className='transition-transform duration-300 group-hover:translate-x-1'>
        →
      </span>
    </Link>
  );
}
