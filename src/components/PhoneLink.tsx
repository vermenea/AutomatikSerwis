import Link from 'next/link';

export default function PhoneLink() {
  return (
    <Link href='tel:+48604693207' className='hover:underline'>
      +48 604-693-207
    </Link>
  );
}
