'use client'

import Link from 'next/link'
import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className='flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center text-secondary'>
      <p className='text-sm text-[#8ba6c1]'>{'// runtime error'}</p>
      <h1 className='text-2xl sm:text-4xl text-secondary-white'>Something went wrong</h1>
      <p className='max-w-md'>
        <span className='text-gradient-blue'>throw</span>{' '}
        <span className='text-[#e99287]'>&quot;unexpected error&quot;</span>;
        {' '}An unexpected error occurred. Try again, or head back home.
      </p>
      <div className='flex flex-wrap items-center justify-center gap-3'>
        <button
          type='button'
          onClick={reset}
          className='button focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-white/60'
        >
          _try-again
        </button>
        <Link
          href='/'
          className='button focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-white/60'
        >
          _go-home
        </Link>
      </div>
    </div>
  )
}
