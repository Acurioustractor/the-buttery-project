'use client'

import { useState, useEffect } from 'react'

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-buttery-black/90 backdrop-blur-md py-4' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-[1440px] mx-auto px-8 md:px-20 flex items-center justify-between">
        <a href="/" className="block">
          <img src="/brand/logo-white.png" alt="The Buttery" className="h-7 w-auto" />
        </a>
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: 'Timeline', href: '/timeline' },
            { label: 'Scrapbook', href: '/scrapbook' },
            { label: 'Voices', href: '/voices' },
            { label: 'Impact', href: '/impact' },
            { label: 'Archive', href: '/archive' },
          ].map(item => (
            <a
              key={item.label}
              href={item.href}
              className="text-parchment/70 text-xs font-body tracking-[0.15em] uppercase hover:text-parchment transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/next-chapter#join"
            className="bg-teal text-parchment text-xs font-body tracking-[0.15em] uppercase px-6 py-2.5 hover:bg-teal-dark transition-colors"
          >
            Join the Build
          </a>
        </div>
      </div>
    </nav>
  )
}
