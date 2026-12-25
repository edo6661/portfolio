import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page Not Found',
}

export default function NotFound() {
  return (
    <div className='flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center text-secondary'>
      <p className='text-sm text-[#8ba6c1]'>{'// error 404'}</p>
      <h1 className='text-4xl sm:text-6xl text-secondary-white'>404</h1>
      <p className='max-w-md'>
        <span className='text-gradient-blue'>const</span>{' '}
        <span className='text-[#43d9ad]'>page</span> = <span className='text-[#e99287]'>null</span>;
        {' '}This route does not exist or has moved.
      </p>
      <Link
        href='/'
        className='button focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-white/60'
      >
        _go-home
      </Link>
    </div>
  )
}
