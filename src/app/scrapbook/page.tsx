'use client'

import { useState, useEffect } from 'react'
import { Navigation } from '@/components/ui/Navigation'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { Footer } from '@/components/sections/Footer'
import { supabase } from '@/lib/supabase'

const ORG_ID = process.env.NEXT_PUBLIC_BUTTERY_ORG_ID

interface MediaAsset {
  id: string
  title: string
  description: string
  media_type: string
  url: string
  cdn_url: string
  cultural_tags: string[]
  attribution_text: string
  metadata: {
    era?: string
    chapter?: string
    chapter_lyric?: string
    chapter_theme?: string
    year?: number
    tags?: string[]
    lyrics_excerpt?: string
    episode_number?: number
  }
}

const CHAPTERS = [
  {
    key: 'separation',
    lyric: 'Was a year since he\'d seen her',
    theme: 'What came before',
    description: 'A butter factory in the hinterland. A festival that changed everything. A reverend who saw what others couldn\'t.',
    color: '#8B7355',
    bg: 'bg-charcoal',
    textColor: 'text-parchment',
  },
  {
    key: 'the_buttery',
    lyric: 'He went to the Buttery, stayed about a year',
    theme: 'The place, the people, the work',
    description: 'From drop-in refuge to Therapeutic Community. Fifty years of quiet, relentless work — turning a building into a beacon.',
    color: '#0092B9',
    bg: 'bg-buttery-black',
    textColor: 'text-parchment',
  },
  {
    key: 'the_letter',
    lyric: 'Then he wrote a letter, said I want to see you',
    theme: 'The voices reaching out',
    description: 'The stories that echo through hallways and years. Staff who stayed for decades. Alumni who came back to help. The podcast that captured it all.',
    color: '#2D8B6F',
    bg: 'bg-parchment',
    textColor: 'text-charcoal',
  },
  {
    key: 'sounded_better',
    lyric: 'She thought he sounded better',
    theme: 'The evidence it works',
    description: 'Ten thousand residential participants. Twenty thousand in the community. Research that proves recovery is more than abstinence — it\'s rebuilding a life.',
    color: '#0092B9',
    bg: 'bg-teal',
    textColor: 'text-parchment',
  },
  {
    key: 'sent_the_fare',
    lyric: 'She sent him up the fare',
    theme: 'The community that believes',
    description: 'Government funding, philanthropic anchors, micro-donors in the Recovery Circle. The Safe Haven response to catastrophic floods. A community that shows up.',
    color: '#4A6FA5',
    bg: 'bg-charcoal',
    textColor: 'text-parchment',
  },
  {
    key: 'to_her_door',
    lyric: 'Shaking in his seat, riding through the streets, in a silvertop to her door',
    theme: 'The homecoming',
    description: 'Every recovery is a homecoming. The next chapter begins — building the future on the foundations of fifty years.',
    color: '#C4A35A',
    bg: 'bg-buttery-black',
    textColor: 'text-parchment',
  },
]

function MediaCard({ asset }: { asset: MediaAsset }) {
  const isImage = asset.media_type === 'image'
  const isAudio = asset.media_type === 'audio'
  const isDocument = asset.media_type === 'document'

  const typeBadgeColors: Record<string, string> = {
    image: 'bg-teal/20 text-teal',
    audio: 'bg-purple-500/20 text-purple-300',
    document: 'bg-amber-500/20 text-amber-300',
    video: 'bg-red-500/20 text-red-300',
  }

  return (
    <div className="group relative overflow-hidden bg-buttery-black/50 backdrop-blur-sm border border-parchment/10 hover:border-parchment/25 transition-all duration-500">
      {/* Image preview */}
      {isImage && asset.cdn_url && (
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={asset.cdn_url}
            alt={asset.title}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
          />
        </div>
      )}

      {/* Audio player */}
      {isAudio && asset.url && (
        <div className="p-6 bg-gradient-to-br from-purple-900/30 to-buttery-black/50 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
            <span className="text-purple-300 text-sm font-body tracking-wider">AUDIO</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-parchment text-sm font-body font-medium truncate">{asset.title}</p>
            {asset.metadata?.episode_number && (
              <p className="text-parchment/40 text-xs font-body">Episode {asset.metadata.episode_number}</p>
            )}
          </div>
        </div>
      )}

      {/* Document preview */}
      {isDocument && (
        <div className="p-6 bg-gradient-to-br from-amber-900/20 to-buttery-black/50 flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-500/20 flex items-center justify-center shrink-0">
            <span className="text-amber-300 text-sm font-body tracking-wider">DOC</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-parchment text-sm font-body font-medium truncate">{asset.title}</p>
            {asset.metadata?.year && (
              <p className="text-parchment/40 text-xs font-body">{asset.metadata.year}</p>
            )}
          </div>
        </div>
      )}

      {/* Info */}
      <div className="p-4">
        {!isAudio && !isDocument && (
          <h3 className="text-parchment text-sm font-body font-medium mb-1 line-clamp-2">{asset.title}</h3>
        )}
        <p className="text-parchment/40 text-xs font-body line-clamp-2 mb-3">{asset.description?.slice(0, 120)}</p>

        <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-[10px] font-body px-2 py-0.5 uppercase tracking-wider ${typeBadgeColors[asset.media_type] || 'bg-parchment/10 text-parchment/50'}`}>
            {asset.media_type}
          </span>
          {asset.metadata?.era && (
            <span className="text-[10px] font-body px-2 py-0.5 bg-parchment/5 text-parchment/30 uppercase tracking-wider">
              {asset.metadata.era}
            </span>
          )}
          {asset.attribution_text && (
            <span className="text-[10px] font-body text-parchment/20 truncate">
              {asset.attribution_text.slice(0, 30)}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ScrapbookPage() {
  const [assets, setAssets] = useState<MediaAsset[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchAssets() {
      const { data, error } = await supabase
        .from('media_assets')
        .select('id, title, description, media_type, url, cdn_url, cultural_tags, attribution_text, metadata')
        .eq('organization_id', ORG_ID)
        .order('created_at', { ascending: true })

      if (!error && data) {
        setAssets(data as MediaAsset[])
      }
      setLoading(false)
    }
    fetchAssets()
  }, [])

  const getChapterAssets = (chapterKey: string) =>
    assets.filter(a => a.metadata?.chapter === chapterKey)

  return (
    <main>
      <Navigation />

      {/* Cinematic Hero — aged paper scrapbook feel */}
      <section className="relative h-[65vh] min-h-[480px] flex flex-col justify-end overflow-hidden">
        {/* Background — aged paper texture, full coverage */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/brand/texture-paper.png)', backgroundSize: '600px' }}
        />
        {/* Dark wash over the paper */}
        <div className="absolute inset-0 bg-buttery-black/90" />
        {/* Corrugated iron texture — faint industrial memory */}
        <div
          className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
          style={{ backgroundImage: 'url(/brand/texture-iron.png)', backgroundSize: '300px' }}
        />
        {/* Warm glow — bottom left */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 20% 80%, rgba(139,115,85,0.15) 0%, transparent 60%)',
        }} />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-8 md:px-20 pb-16 md:pb-24 pt-32">
          <a href="/" className="text-parchment/40 text-xs font-body tracking-wider uppercase hover:text-parchment/60 transition-colors">
            ← Back to Home
          </a>
          <div className="mt-12 max-w-3xl">
            <p className="text-[#C4A35A] text-[10px] md:text-xs font-body tracking-[0.4em] uppercase mb-5">
              The Scrapbook
            </p>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-[100px] font-bold italic text-parchment leading-[1.05] tracking-tight mb-6">
              To Her Door
            </h1>
            <p className="font-heading text-lg md:text-xl italic text-parchment/35 leading-relaxed mb-2">
              &ldquo;He went to the Buttery, stayed about a year&rdquo;
            </p>
            <p className="text-parchment/20 text-xs font-body tracking-[0.15em] mb-8">
              — Paul Kelly, 1987
            </p>
            <p className="text-parchment/50 text-base font-body font-light max-w-xl leading-relaxed">
              Every line of the song tells a chapter of The Buttery&apos;s story.
              Every photo, document, and voice is real.
            </p>
          </div>
        </div>

        {/* Floating lyric — right side */}
        <div className="hidden lg:block absolute right-16 top-1/2 -translate-y-1/2 z-10">
          <p className="font-heading text-2xl italic text-parchment/[0.07] leading-relaxed text-right">
            They got married early,<br />
            never had no money
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-parchment/20 animate-pulse" />
        </div>
      </section>

      {/* Lyric chapters */}
      {CHAPTERS.map((chapter, ci) => {
        const chapterAssets = getChapterAssets(chapter.key)
        return (
          <section key={chapter.key} className={`${chapter.bg} py-20 md:py-28 relative`}>
            {/* Chapter header */}
            <div className="max-w-[1440px] mx-auto px-8 md:px-20 mb-12">
              <ScrollReveal>
                <div className="flex items-start gap-6 mb-8">
                  <span
                    className="font-heading text-6xl md:text-8xl font-bold opacity-20 leading-none"
                    style={{ color: chapter.color }}
                  >
                    {ci + 1}
                  </span>
                  <div>
                    <h2
                      className={`font-heading text-3xl md:text-5xl font-bold italic ${chapter.textColor} leading-tight mb-3`}
                    >
                      &ldquo;{chapter.lyric}&rdquo;
                    </h2>
                    <p className={`${chapter.textColor} opacity-40 text-xs font-body tracking-[0.2em] uppercase`}>
                      {chapter.theme}
                    </p>
                  </div>
                </div>
                <p className={`${chapter.textColor} opacity-60 text-base font-body font-light max-w-2xl leading-relaxed`}>
                  {chapter.description}
                </p>
              </ScrollReveal>
            </div>

            {/* Media grid */}
            {loading ? (
              <div className="max-w-[1440px] mx-auto px-8 md:px-20">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="bg-parchment/5 animate-pulse aspect-[4/3]" />
                  ))}
                </div>
              </div>
            ) : chapterAssets.length > 0 ? (
              <div className="max-w-[1440px] mx-auto px-8 md:px-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {chapterAssets.map((asset, ai) => (
                    <ScrollReveal key={asset.id} delay={ai * 80}>
                      <MediaCard asset={asset} />
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            ) : (
              <div className="max-w-[1440px] mx-auto px-8 md:px-20">
                <div className={`border border-dashed ${chapter.textColor === 'text-charcoal' ? 'border-charcoal/20' : 'border-parchment/10'} p-12 text-center`}>
                  <p className={`${chapter.textColor} opacity-30 text-sm font-body italic`}>
                    Stories for this chapter are being collected...
                  </p>
                </div>
              </div>
            )}

            {/* Lyric connector */}
            {ci < CHAPTERS.length - 1 && (
              <div className="flex justify-center mt-16">
                <div className="w-px h-16" style={{ background: `linear-gradient(to bottom, ${chapter.color}40, transparent)` }} />
              </div>
            )}
          </section>
        )
      })}

      {/* Full lyrics section — cinematic with texture */}
      <section className="relative bg-buttery-black py-24 md:py-32 overflow-hidden">
        {/* Aged paper texture */}
        <div
          className="absolute inset-0 opacity-[0.04] mix-blend-multiply"
          style={{ backgroundImage: 'url(/brand/texture-paper.png)', backgroundSize: '500px' }}
        />
        {/* Warm heritage glow centered */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(196,163,90,0.06) 0%, transparent 60%)',
        }} />

        <div className="relative z-10 max-w-[800px] mx-auto px-8 text-center">
          <ScrollReveal>
            <p className="text-[#C4A35A] text-xs font-body tracking-[0.25em] uppercase mb-8">
              The Full Song
            </p>
            <div className="font-heading text-xl md:text-2xl italic text-parchment/70 leading-relaxed space-y-6">
              <p>How he loved her, how he missed her</p>
              <p>His mother said to him,<br />come on now it&apos;s for the best</p>
              <p>How he loved her, how he missed her</p>
              <p>He packed his bag and headed west</p>
              <p className="text-parchment/30">. . .</p>
              <p>Was a year since he&apos;d seen her</p>
              <p className="text-teal text-2xl md:text-3xl">
                He went to the Buttery,<br />stayed about a year
              </p>
              <p>Then he wrote a letter,<br />said I want to see you</p>
              <p>She thought he sounded better,<br />she sent him up the fare</p>
              <p className="text-parchment/30">. . .</p>
              <p>He came down on a Monday,<br />shaking in his seat</p>
              <p className="text-parchment text-2xl md:text-3xl">
                Riding through the streets<br />
                In a silvertop<br />
                To her door
              </p>
            </div>
            <div className="mt-12">
              <div className="w-16 h-0.5 bg-teal mx-auto mb-4" />
              <p className="text-parchment/30 text-sm font-body">
                Paul Kelly and the Coloured Girls, 1987<br />
                ARIA Award Best Video (dir. Claudia Castle) · #14 Australian Singles Chart
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-parchment py-20 md:py-28">
        <div className="max-w-[800px] mx-auto px-8 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal mb-6">
              Add to the Scrapbook
            </h2>
            <p className="text-buttery-grey text-base font-body font-light leading-relaxed mb-8">
              Were you part of The Buttery&apos;s story? Staff, alumni, family, community —
              your photos, letters, and memories belong here. Share through Empathy Ledger
              and your contribution will find its place in the story.
            </p>
            <a
              href="/voices"
              className="inline-block bg-teal text-parchment text-sm font-body tracking-[0.15em] uppercase px-10 py-4 hover:bg-teal-dark transition-colors"
            >
              Share Your Story →
            </a>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}
