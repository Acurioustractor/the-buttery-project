'use client'

import { useState } from 'react'
import { Navigation } from '@/components/ui/Navigation'
import { Footer } from '@/components/sections/Footer'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { PODCAST_EPISODES } from '@/data/timeline'

type ArchiveCategory = 'all' | 'annual-reports' | 'research' | 'news' | 'podcast' | 'government'

interface ArchiveItem {
  title: string
  category: ArchiveCategory
  year: number | string
  description: string
  type: string
}

const ARCHIVE_ITEMS: ArchiveItem[] = [
  // Annual Reports
  { title: 'Annual Report 2024–25', category: 'annual-reports', year: 2025, description: 'The Buttery Limited annual report covering financial year 2024–25, including Safe Haven outcomes and residential program data.', type: 'Annual Report' },
  { title: 'Annual Report 2023–24', category: 'annual-reports', year: 2024, description: 'Financial year 2023–24 report. 50th anniversary year, featuring the launch of "To Their Door" podcast.', type: 'Annual Report' },
  { title: 'Annual Report 2022–23', category: 'annual-reports', year: 2023, description: 'Post-flood reporting period. First full year of Safe Haven hub operations across the Northern Rivers.', type: 'Annual Report' },
  { title: 'Annual Report 2021–22', category: 'annual-reports', year: 2022, description: 'The year of catastrophic floods. Emergency pivot to crisis support documented in detail.', type: 'Annual Report' },
  { title: 'Annual Report 2020–21', category: 'annual-reports', year: 2021, description: 'COVID-19 response year. Telehealth expansion and service continuity during lockdowns.', type: 'Annual Report' },
  { title: 'Annual Report 2019–20', category: 'annual-reports', year: 2020, description: 'Pre-pandemic baseline year. Expansion of Footprints2Wellbeing consortium.', type: 'Annual Report' },
  { title: 'Annual Report 2018–19', category: 'annual-reports', year: 2019, description: 'Second full year of The Buttery Private social enterprise operations.', type: 'Annual Report' },
  { title: 'Annual Report 2017–18', category: 'annual-reports', year: 2018, description: 'Launch year for The Buttery Private. Cross-subsidy model begins.', type: 'Annual Report' },

  // Research
  { title: 'TC Participant Outcomes 2025', category: 'research', year: 2025, description: 'Current outcomes data from the residential Therapeutic Community program — completion rates, employment, and wellbeing indicators.', type: 'Research' },
  { title: 'Safe Haven Evaluation 2025', category: 'research', year: 2025, description: 'Comprehensive evaluation of the Safe Haven crisis hub model deployed across the Northern Rivers following the 2022 floods.', type: 'Research' },
  { title: 'NDARC Technical Report TR.018', category: 'research', year: '1978–1992', description: 'National Drug and Alcohol Research Centre longitudinal study of The Buttery\'s therapeutic community outcomes over 14 years.', type: 'Research' },
  { title: 'UOW Recovery Study', category: 'research', year: 2018, description: 'Tarran Prangley\'s University of Wollongong research — recovery encompasses self-worth, employment, and community reintegration beyond abstinence.', type: 'Research' },

  // Government
  { title: 'NSW Drug Summit 2024', category: 'government', year: 2024, description: 'The Buttery\'s submission and testimony to the NSW Drug Summit, advocating for evidence-based therapeutic community funding.', type: 'Government' },
  { title: 'NSW Parliament Transcript 2018', category: 'government', year: 2018, description: 'Parliamentary transcript referencing The Buttery\'s model as best practice in residential rehabilitation.', type: 'Government' },
  { title: 'NSW Ice Inquiry Testimony', category: 'government', year: 2018, description: 'Formal testimony to the NSW Parliamentary Inquiry into methamphetamine use, citing Buttery outcomes data.', type: 'Government' },

  // News
  { title: '"50 Years of Saving Lives"', category: 'news', year: 2023, description: 'Bangalow Herald feature marking The Buttery\'s half-century of continuous operation in the Byron Shire hinterland.', type: 'News' },
  { title: 'Byron Echo Open Day Coverage', category: 'news', year: 2025, description: 'Coverage of The Buttery\'s first public open day since 1977. Mayor Sarah Ndiaye attends. Alumni share stories of recovery.', type: 'News' },

  // Podcast
  ...PODCAST_EPISODES.map(ep => ({
    title: `Ep ${ep.ep}: ${ep.title}`,
    category: 'podcast' as ArchiveCategory,
    year: 2023,
    description: ep.description,
    type: 'Podcast',
  })),
]

const FILTER_TABS: { key: ArchiveCategory; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'annual-reports', label: 'Annual Reports' },
  { key: 'research', label: 'Research' },
  { key: 'news', label: 'News' },
  { key: 'podcast', label: 'Podcast' },
  { key: 'government', label: 'Government Docs' },
]

const TYPE_COLORS: Record<string, { bg: string; text: string }> = {
  'Annual Report': { bg: 'bg-teal/10', text: 'text-teal' },
  Research: { bg: 'bg-[#2D8B6F]/10', text: 'text-[#2D8B6F]' },
  Government: { bg: 'bg-[#4A6FA5]/10', text: 'text-[#4A6FA5]' },
  News: { bg: 'bg-[#D4A574]/10', text: 'text-[#D4A574]' },
  Podcast: { bg: 'bg-[#C4A35A]/10', text: 'text-[#C4A35A]' },
}

export default function ArchivePage() {
  const [activeFilter, setActiveFilter] = useState<ArchiveCategory>('all')

  const filtered = activeFilter === 'all'
    ? ARCHIVE_ITEMS
    : ARCHIVE_ITEMS.filter(item => item.category === activeFilter)

  return (
    <main className="bg-parchment min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="bg-buttery-black pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-[1440px] mx-auto px-8 md:px-20">
          <p className="text-teal text-[11px] font-body font-medium tracking-[0.3em] uppercase mb-6">
            The Archive
          </p>
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl text-parchment font-bold leading-[1.1] max-w-5xl">
            Every Document.<br />Every Photo.<br />Every Voice.
          </h1>
          <p className="text-parchment/60 font-body text-lg md:text-xl mt-8 max-w-2xl leading-relaxed">
            Fifty years of records, reports, research, and stories — collected, preserved, and made accessible.
          </p>
        </div>
      </section>

      {/* Filter Tabs + Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-8 md:px-20">

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-12 border-b border-buttery-grey/10 pb-6">
            {FILTER_TABS.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveFilter(tab.key)}
                className={`px-5 py-2 text-xs font-body font-medium tracking-[0.1em] uppercase transition-all ${
                  activeFilter === tab.key
                    ? 'bg-buttery-black text-parchment'
                    : 'bg-cream text-buttery-grey hover:bg-buttery-grey/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Count */}
          <p className="text-buttery-grey font-body text-sm mb-8">
            {filtered.length} item{filtered.length !== 1 ? 's' : ''}
          </p>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, i) => {
              const colors = TYPE_COLORS[item.type] || { bg: 'bg-buttery-grey/10', text: 'text-buttery-grey' }
              return (
                <ScrollReveal key={`${item.title}-${i}`} delay={i * 40}>
                  <div className="bg-cream border border-buttery-grey/10 p-6 h-full flex flex-col">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <span className={`text-[10px] font-body font-medium tracking-[0.1em] uppercase px-3 py-1 rounded-full ${colors.bg} ${colors.text} flex-shrink-0`}>
                        {item.type}
                      </span>
                      <span className="text-buttery-grey/60 font-body text-xs flex-shrink-0">
                        {item.year}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg text-buttery-black font-semibold mb-3 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-buttery-grey font-body text-sm leading-relaxed flex-1 mb-4">
                      {item.description}
                    </p>
                    <a
                      href="#"
                      className="text-teal font-body text-sm font-medium hover:text-teal/80 transition-colors self-start"
                    >
                      View &rarr;
                    </a>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Paul Kelly / To Her Door */}
      <section className="bg-charcoal py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-8 md:px-20">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal>
              <p className="text-[#C4A35A] text-[11px] font-body font-medium tracking-[0.3em] uppercase mb-8">
                &ldquo;To Her Door&rdquo; &mdash; Paul Kelly, 1987
              </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <blockquote className="font-heading text-xl md:text-2xl lg:text-3xl text-parchment/90 italic leading-relaxed mb-10">
                &ldquo;They got married early, never had no money<br />
                Then when he got laid off they really hit the skids<br />
                He started up drinking, then came the fighting<br />
                He took it pretty badly, she took both the kids<br />
                <br />
                He went to the Buttery, stayed about a year<br />
                Then he wrote a letter, said I want to see you<br />
                She thought he sounded better<br />
                She sent him up the fare<br />
                He came to her door, he came to her door<br />
                He came to her door&rdquo;
              </blockquote>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <p className="text-parchment/40 font-body text-sm leading-relaxed max-w-xl mx-auto">
                In 1987, Paul Kelly and the Coloured Girls released &ldquo;To Her Door&rdquo; &mdash; a song that
                embedded The Buttery into the Australian national consciousness. The lyric &ldquo;He went to
                the Buttery, stayed about a year&rdquo; gave voice to the experience of residential recovery
                in a way no clinical report ever could. The song reached #14 on the ARIA charts and won
                the 1988 ARIA Award for Best Video.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={500}>
              <p className="text-parchment/30 font-body text-xs mt-8 italic">
                Words and music by Paul Kelly. &copy; Sony/ATV Music Publishing.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
