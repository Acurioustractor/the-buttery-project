'use client'

export function Hero() {
  return (
    <section id="history" className="relative h-screen min-h-[700px] flex flex-col justify-end overflow-hidden">
      {/* Background — Northern Rivers cinematic landscape */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/brand/hero-landscape.png)',
        }}
      />
      {/* Overlay — 75% with left-to-right gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, rgba(10,10,9,0.92) 0%, rgba(10,10,9,0.75) 35%, rgba(10,10,9,0.4) 65%, rgba(10,10,9,0.2) 100%)',
        }}
      />

      {/* Logo */}
      <div className="absolute top-8 left-8 md:top-12 md:left-20 z-10">
        <img src="/brand/logo-white.png" alt="The Buttery" className="h-6 md:h-7" />
      </div>

      {/* Content — left-aligned, vertical center to bottom */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-8 md:px-20 pb-16 md:pb-24 flex flex-col justify-end h-full pt-32">
        <div className="max-w-2xl">
          <p className="text-teal text-[10px] md:text-xs font-body tracking-[0.4em] uppercase mb-6">
            A Documentary Experience
          </p>
          <h1 className="font-heading text-5xl md:text-7xl lg:text-[117px] font-bold italic text-parchment leading-[1.05] tracking-tight mb-8">
            Fifty years of<br />
            coming home
          </h1>
          <p className="font-heading text-lg md:text-xl italic text-parchment/40 leading-relaxed mb-2">
            &ldquo;He went to the Buttery, stayed about a year&rdquo;
          </p>
          <p className="text-parchment/25 text-xs font-body tracking-[0.15em] mb-10">
            — Paul Kelly, 1987
          </p>
          <a
            href="/scrapbook"
            className="inline-block border border-parchment/30 text-parchment text-[11px] font-body tracking-[0.2em] uppercase px-8 py-3.5 hover:bg-parchment/10 transition-all duration-300"
          >
            Begin the Journey
          </a>
        </div>
      </div>

      {/* Lyric overlay — floating on the right */}
      <div className="hidden lg:block absolute right-20 bottom-32 z-10">
        <p className="font-heading text-3xl italic text-parchment/15 leading-relaxed text-right">
          &ldquo;She thought he sounded better,<br />
          she sent him up the fare&rdquo;
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-parchment/30 animate-pulse" />
      </div>
    </section>
  )
}
