export function Footer() {
  return (
    <footer className="bg-charcoal py-16 md:py-20">
      <div className="max-w-[1440px] mx-auto px-8 md:px-20">
        <div className="flex flex-col md:flex-row md:justify-between gap-12 mb-12">
          {/* Left */}
          <div>
            <img src="/brand/logo-white.png" alt="The Buttery" className="h-6 w-auto mb-2" />
            <p className="text-parchment/50 text-sm font-body italic mb-4">
              Every recovery is a homecoming
            </p>
            <p className="text-parchment/30 text-xs font-body leading-relaxed">
              346 Lismore Road, Binna Burra NSW 2479<br />
              ABN 53 130 812 994
            </p>
          </div>

          {/* Right - columns */}
          <div className="flex gap-16">
            <div>
              <p className="text-parchment/50 text-[11px] font-body font-medium tracking-[0.15em] uppercase mb-4">
                Explore
              </p>
              <div className="space-y-3">
                {['History', 'Timeline', 'Voices', 'Impact', 'Archive'].map(item => (
                  <a key={item} href={`/${item.toLowerCase()}`} className="block text-parchment/70 text-sm font-body font-light hover:text-parchment transition-colors">
                    {item}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-parchment/50 text-[11px] font-body font-medium tracking-[0.15em] uppercase mb-4">
                Get Involved
              </p>
              <div className="space-y-3">
                {['Share Your Story', 'Support the Build', 'Listen', 'Contact'].map(item => (
                  <a key={item} href="#" className="block text-parchment/70 text-sm font-body font-light hover:text-parchment transition-colors">
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-parchment/10 pt-8 flex flex-col md:flex-row md:justify-between gap-4">
          <p className="text-parchment/30 text-[11px] font-body">
            &copy; 2026 The Buttery Limited. Built with Empathy Ledger.
          </p>
          <p className="text-parchment/30 text-[11px] font-body">
            Powered by A Curious Tractor
          </p>
        </div>
      </div>
    </footer>
  )
}
