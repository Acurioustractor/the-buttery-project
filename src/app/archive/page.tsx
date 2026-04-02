'use client'

import { useState } from 'react'
import { Navigation } from '@/components/ui/Navigation'
import { Footer } from '@/components/sections/Footer'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { PODCAST_EPISODES } from '@/data/timeline'

// ---------------------------------------------------------------------------
// Types & categories
// ---------------------------------------------------------------------------

type ArchiveCategory =
  | 'all'
  | 'annual-reports'
  | 'research'
  | 'news'
  | 'podcast'
  | 'government'
  | 'historical'
  | 'photos'

interface ArchiveItem {
  title: string
  category: ArchiveCategory
  year: number | string
  description: string
  type: string
  url?: string
  image?: string
}

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const ARCHIVE_ITEMS: ArchiveItem[] = [
  // ---- Annual Reports ----
  { title: 'Annual Report 2024–25', category: 'annual-reports', year: 2025, description: 'The Buttery Limited annual report covering financial year 2024–25, including Safe Haven outcomes and residential program data.', type: 'Annual Report' },
  { title: 'Annual Report 2023–24', category: 'annual-reports', year: 2024, description: 'Financial year 2023–24 report. 50th anniversary year, featuring the launch of "To Their Door" podcast.', type: 'Annual Report' },
  { title: 'Annual Report 2022–23', category: 'annual-reports', year: 2023, description: 'Post-flood reporting period. First full year of Safe Haven hub operations across the Northern Rivers.', type: 'Annual Report', url: 'http://www.buttery.org.au/s/Annual-Report-2022-2023.pdf' },
  { title: 'Annual Report 2021–22', category: 'annual-reports', year: 2022, description: 'The year of catastrophic floods. Emergency pivot to crisis support documented in detail.', type: 'Annual Report' },
  { title: 'Annual Report 2020–21', category: 'annual-reports', year: 2021, description: 'COVID-19 response year. Telehealth expansion and service continuity during lockdowns.', type: 'Annual Report' },
  { title: 'Annual Report 2019–20', category: 'annual-reports', year: 2020, description: 'Pre-pandemic baseline year. Expansion of Footprints2Wellbeing consortium.', type: 'Annual Report' },
  { title: 'Annual Report 2018–19', category: 'annual-reports', year: 2019, description: 'Second full year of The Buttery Private social enterprise operations.', type: 'Annual Report' },
  { title: 'Annual Report 2017–18', category: 'annual-reports', year: 2018, description: 'Launch year for The Buttery Private. Cross-subsidy model begins.', type: 'Annual Report' },

  // ---- Research ----
  { title: 'NDARC Technical Report TR.018', category: 'research', year: '1980–1992', description: 'National Drug and Alcohol Research Centre longitudinal study — 1,219 admissions across 12 years. Average age rose from 24.6 to 32.1. 85% nominated opioids as drug of choice. Contains detailed founding history in introduction.', type: 'Research', url: 'https://ndarc.med.unsw.edu.au/sites/default/files/ndarc/resources/TR.018.pdf' },
  { title: 'TC Participant Outcomes 2025', category: 'research', year: 2025, description: 'Current outcomes data from the residential Therapeutic Community program — completion rates, employment, and wellbeing indicators.', type: 'Research' },
  { title: 'Safe Haven Evaluation 2025', category: 'research', year: 2025, description: 'Comprehensive evaluation of the Safe Haven crisis hub model deployed across the Northern Rivers following the 2022 floods.', type: 'Research' },
  { title: 'UOW Recovery Study (Prangley)', category: 'research', year: 2018, description: 'Tarran Prangley\'s University of Wollongong research — recovery encompasses self-worth, employment, and community reintegration beyond abstinence.', type: 'Research' },

  // ---- Government ----
  { title: 'NSW Drug Summit 2024', category: 'government', year: 2024, description: 'The Buttery\'s submission and testimony to the NSW Drug Summit, advocating for evidence-based therapeutic community funding.', type: 'Government' },
  { title: 'NSW Parliament Transcript 2018', category: 'government', year: 2018, description: 'Parliamentary transcript referencing The Buttery\'s model as best practice in residential rehabilitation.', type: 'Government' },
  { title: 'NSW Ice Inquiry Testimony', category: 'government', year: 2018, description: 'Formal testimony to the NSW Parliamentary Inquiry into methamphetamine use, citing Buttery outcomes data.', type: 'Government' },
  { title: 'NSW Dairy Industry Research', category: 'government', year: 1999, description: 'NSW Parliament research paper documenting the dairy industry history — context for the NORCO butter factory that became The Buttery.', type: 'Government', url: 'https://www.parliament.nsw.gov.au/researchpapers/Documents/dairy-industry-in-nsw-past-and-present/23-99.pdf' },

  // ---- News ----
  { title: '"50 Years of Saving Lives"', category: 'news', year: 2023, description: 'Bangalow Herald feature. CEO Leone Crayden: "There are 90 people on the waiting list." Covers founding by Rev. John McKnight, evolution from drop-in centre, 2,500 residents served annually.', type: 'News', url: 'https://www.bangalowherald.com.au/index.php/2023/09/01/the-buttery-50-years-of-saving-lives/', image: '/brand/hero-buttery-50th.jpg' },
  { title: '"What\'s Behind the Buttery Doors?"', category: 'news', year: 2025, description: 'The Echo covers the first public open day since 1977. CEO Leone Crayden shared how the early rehab was nicknamed "The Churn". Recovery stories shared publicly for the first time in decades.', type: 'News', url: 'https://www.echo.net.au/2025/05/whats-behind-the-buttery-doors/' },
  { title: '"Buttery Starts Free Rehab Program"', category: 'news', year: 2017, description: 'The Echo reports on The Buttery\'s expansion of free rehabilitation services to the Northern Rivers community.', type: 'News', url: 'https://www.echo.net.au/2017/04/buttery-starts-free-rehab-program/' },
  { title: '"New Era in Buttery Leadership"', category: 'news', year: 2018, description: 'The Echo covers the leadership transition at The Buttery, marking a new chapter in the organisation\'s governance.', type: 'News', url: 'https://www.echo.net.au/2018/10/new-era-buttery-leadership/' },
  { title: '"Funding the Fight for Addiction Recovery"', category: 'news', year: 2024, description: 'Tweed Coast Times covers the funding challenges facing addiction recovery services in the Northern Rivers region.', type: 'News', url: 'https://timesnewsgroup.com.au/tweedcoasttimes/news/funding-the-fight-for-addiction-recovery/' },

  // ---- Podcast ----
  ...PODCAST_EPISODES.map(ep => ({
    title: `Ep ${ep.ep}: ${ep.title}`,
    category: 'podcast' as ArchiveCategory,
    year: 2023,
    description: ep.description,
    type: 'Podcast',
  })),

  // ---- Historical Sources ----
  { title: 'The Buttery — Official History', category: 'historical', year: '1973–2025', description: 'From the official website: NORCO factory closed 1947, purchased 1972 by Rev. McKnight, opened 1973. First grant 1975, first constitution 1979. Andrew Biven introduced group therapy, left 1985 for Adelaide.', type: 'Historical', url: 'https://www.buttery.org.au/history', image: '/brand/history-screenshot.jpg' },
  { title: 'Aquarius Festival — State Library Archive', category: 'historical', year: 1973, description: 'State Library of NSW "Under the Rainbow" collection. The 10-day festival in Nimbin (May 1973) directly led to the youth influx that prompted Rev. McKnight to open The Buttery. Photos by Roger Marchant.', type: 'Historical', url: 'https://www.sl.nsw.gov.au/stories/under-rainbow-nimbin-aquarius-festival', image: '/brand/aquarius-yoga.jpg' },
  { title: 'NORCO Co-operative History', category: 'historical', year: '1895–1947', description: 'At its peak NORCO operated 20 factories including Binna Burra. Founded 1895 by 40 farmers near Byron Bay. Record output of 18,353 tons of butter in 1932. Binna Burra factory closed 1947.', type: 'Historical', url: 'https://www.norco.com.au/historical-events.php', image: '/brand/norco-history1.jpg' },
  { title: 'Bangalow Historical Society', category: 'historical', year: '1895–present', description: 'Heritage House museum at Ashton & Deacon Streets, Bangalow. Collection includes photographs, magazines, and newspapers covering Byron Shire history. Key contact for NORCO butter factory archival photos.', type: 'Historical', url: 'https://bangalowhistoricalsociety.org.au/' },
  { title: 'Richmond River Historical Society — Dairying', category: 'historical', year: '1890s–1950s', description: 'Lismore-based historical society with dairy industry records covering the Northern Rivers. Includes records on NORCO cooperatives and cream boats.', type: 'Historical', url: 'https://www.richhistory.org.au/lismore-history/district-history/dairying/' },
  { title: 'Nimbin Aquarius Festival Archive', category: 'historical', year: 1973, description: 'Community-maintained WordPress archive of festival materials, photographs, and recollections from the event that changed the Northern Rivers forever.', type: 'Historical', url: 'https://nimbinaquarius1973.wordpress.com/' },
  { title: 'NFSA — Aquarius Festival Film', category: 'historical', year: 1973, description: 'National Film and Sound Archive footage of the Nimbin Aquarius Festival, including Pastor Don Brady and dancers. Primary source moving image from the founding era.', type: 'Historical', url: 'https://www.nfsa.gov.au/collection/curated/asset/100063-nimbin-aquarius-festival-pastor-don-brady-and-dancers' },
  { title: '"Remembering Aquarius: 50 years on"', category: 'historical', year: 2023, description: 'Australian Geographic retrospective with historical context and photographs from the festival that shaped the Northern Rivers counterculture movement.', type: 'Historical', url: 'https://www.australiangeographic.com.au/history-culture/2023/01/remembering-aquarius-50-years-on-from-the-iconic-featival/' },
  { title: '"Nimbin Before and After"', category: 'historical', year: 2019, description: 'The Conversation academic article with local voices on how the 1973 Aquarius Festival changed a town forever. Context for The Buttery\'s founding amid the counterculture wave.', type: 'Historical', url: 'https://theconversation.com/nimbin-before-and-after-local-voices-on-how-the-1973-aquarius-festival-changed-a-town-forever-116165' },
  { title: 'Aquarius50 — Peter Derrett Photos', category: 'historical', year: 1973, description: 'Photo collection from the 1973 Nimbin Aquarius Festival by Peter Derrett. Published for the 50th anniversary in 2023.', type: 'Historical', url: 'https://arr.news/2023/05/01/aquarius50-photos-of-the-1973-nimbin-aquarius-festival-by-peter-derrett/' },
  { title: 'Trove — Binna Burra Archives', category: 'historical', year: '1910s–1970s', description: 'National Library of Australia digitised newspaper collection. Search "butter factory" + "Binna Burra" for factory-era coverage, or "The Buttery" + "Bangalow" for early rehabilitation coverage.', type: 'Historical', url: 'https://trove.nla.gov.au/search/category/newspapers?keyword=%22Binna%20Burra%22%20%22butter%20factory%22' },
  { title: 'Northern Rivers Dairy History', category: 'historical', year: '1890s–1960s', description: 'Flo Gardens blog documenting the dairy industry history of the Northern Rivers — NORCO, cream boats, cooperatives. Context for The Buttery\'s physical origins.', type: 'Historical', url: 'https://www.flogardens.com.au/blog/dairy-history-northern-rivers-nsw' },

  // ---- Photos ----
  { title: 'Rev. John McKnight (Founder)', category: 'photos', year: '1970s', description: 'Church Army Officer in the Anglican parish of Ballina. Purchased the old NORCO butter factory in 1972 and opened The Buttery in 1973 as a youth refuge.', type: 'Photo', image: '/brand/hero-mcknight.jpg' },
  { title: 'The Original Butter Factory', category: 'photos', year: '1970s', description: 'The converted NORCO butter factory at Binna Burra that became The Buttery. Built circa 1913, closed 1947, purchased by McKnight 1972.', type: 'Photo', image: '/brand/hero-will-buttery.jpeg' },
  { title: 'The Buttery — 50th Anniversary', category: 'photos', year: 2023, description: 'The Buttery campus during the 50th anniversary celebrations. 150 supporters attended the gala dinner. Rick Grossman (Hoodoo Gurus) performed.', type: 'Photo', image: '/brand/hero-buttery-50th.jpg' },
  { title: 'The Buttery Campus', category: 'photos', year: '2020s', description: 'The residential campus at Binna Burra in the Byron Shire hinterland — the heart of the Therapeutic Community program.', type: 'Photo', image: '/brand/hero-campus.jpg' },
  { title: 'Community & Staff', category: 'photos', year: '2020s', description: 'Staff and community at The Buttery. CEO Leone Crayden notes: "It is a true community organisation."', type: 'Photo', image: '/brand/hero-community.jpg' },
  { title: 'Aquarius Festival, Nimbin 1973', category: 'photos', year: 1973, description: 'From the State Library of NSW Rainbow Archive. Photograph by Roger Marchant (1975–1985). The festival that brought thousands of young people to the Northern Rivers.', type: 'Photo', image: '/brand/aquarius-yoga.jpg' },
  { title: 'Aquarius Festival Banner', category: 'photos', year: 1973, description: '"Better active today than radioactive tomorrow" — banner from the Aquarius Festival. State Library of NSW, photographer Roger Marchant.', type: 'Photo', image: '/brand/aquarius-banner.jpg' },
  { title: 'Safe Haven Crisis Hub', category: 'photos', year: '2022–2025', description: 'Safe Haven North Coast hub — free, no-appointment walk-in mental health support for communities devastated by the 2022 floods.', type: 'Photo', image: '/brand/hero-safehaven.png' },
  { title: 'Flood Response Volunteers', category: 'photos', year: 2022, description: 'Volunteers during the catastrophic Northern Rivers floods. The Buttery was commissioned to operate Safe Haven crisis hubs across the region.', type: 'Photo', image: '/brand/hero-flood-volunteers.png' },
  { title: 'NORCO History — Early Operations', category: 'photos', year: '1900s', description: 'From the NORCO Co-operative historical archive. NORCO began 1895 at Clunes near Byron Bay and at peak operated 20 factories including Binna Burra.', type: 'Photo', image: '/brand/norco-history1.jpg' },
]

const FILTER_TABS: { key: ArchiveCategory; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'photos', label: 'Photos' },
  { key: 'historical', label: 'Historical Sources' },
  { key: 'news', label: 'News' },
  { key: 'podcast', label: 'Podcast' },
  { key: 'annual-reports', label: 'Annual Reports' },
  { key: 'research', label: 'Research' },
  { key: 'government', label: 'Government' },
]

const TYPE_COLORS: Record<string, { bg: string; text: string }> = {
  'Annual Report': { bg: 'bg-teal/10', text: 'text-teal' },
  Research: { bg: 'bg-[#2D8B6F]/10', text: 'text-[#2D8B6F]' },
  Government: { bg: 'bg-[#4A6FA5]/10', text: 'text-[#4A6FA5]' },
  News: { bg: 'bg-[#D4A574]/10', text: 'text-[#D4A574]' },
  Podcast: { bg: 'bg-[#C4A35A]/10', text: 'text-[#C4A35A]' },
  Historical: { bg: 'bg-[#8B7355]/10', text: 'text-[#8B7355]' },
  Photo: { bg: 'bg-[#C44A4A]/10', text: 'text-[#C44A4A]' },
}

// ---------------------------------------------------------------------------
// Key People data
// ---------------------------------------------------------------------------

const KEY_PEOPLE = [
  { name: 'Rev. John McKnight', role: 'Founder (1972–)', description: 'Church Army Officer, Anglican parish of Ballina. Purchased the old NORCO butter factory in 1972 and opened The Buttery in 1973 as a youth refuge. Later became N.A.D.A. coordinator.', image: '/brand/hero-mcknight.jpg' },
  { name: 'Andrew Biven', role: 'Acting Director (1980–1985)', description: 'Introduced group therapy, documented rules and guidelines, art and craft programs. Transformed The Buttery from informal refuge to structured therapeutic community. Left 1985 to establish a TC in Adelaide.' },
  { name: 'Barry Evans', role: 'CEO (31 years)', description: 'Led The Buttery for three decades, overseeing its growth from small community to the largest drug/alcohol/gambling service provider in the Northern Rivers.' },
  { name: 'Roy Dennett', role: 'Staff (40+ years)', description: 'The longest-serving staff member. Shares anecdotes about The Buttery\'s evolution across four decades in the "To Their Door" podcast, Episode 4.' },
  { name: 'Leone Crayden', role: 'Current CEO', description: 'Led the 50th anniversary celebrations and the first open day since 1977. Also serves as NADA Board Chair. "We haven\'t stood still."' },
  { name: 'Rick Grossman', role: 'Alumni / Hoodoo Gurus', description: 'Ex-participant who went on to become bassist of the Hoodoo Gurus. Performed at the 50-year gala celebration dinner for 150 supporters.' },
  { name: 'David Helfgott', role: 'Patron', description: 'Acclaimed pianist (subject of the film "Shine"). Regular visitor who plays impromptu concerts for residents and personally encourages individuals in recovery.' },
]

// ---------------------------------------------------------------------------
// Podcast episode data with audio URLs
// ---------------------------------------------------------------------------

const PODCAST_DETAIL = [
  { ep: 1, title: 'Origins', guests: 'Dr Ross Lehrman (first board chair), Bob Tissott, Paul Mallum, resident Kyra', audio: 'https://mcdn.podbean.com/mf/web/zhazq2/To_Their_Door_Buttery_Podcast_-_EP01a6ye3.mp3' },
  { ep: 2, title: 'The Community', guests: 'Resident Moana, Michael & Darren (car wash), Rick Grossman (late 1980s)', audio: 'https://mcdn.podbean.com/mf/web/9mid8i/To_Their_Door_Buttery_Podcast_-_EP02a54h6.mp3' },
  { ep: 3, title: 'The People', guests: 'Resident Matt, Amanda & Debbie (intake), Barry Evans (CEO, 31 years)', audio: 'https://mcdn.podbean.com/mf/web/8w5shk/To_Their_Door_Buttery_Podcast_-_EP03avml0.mp3' },
  { ep: 4, title: 'The Stories', guests: 'Rhett, Caitlin, John (former residents), Roy Dennett (40+ years staff)', audio: 'https://mcdn.podbean.com/mf/web/btp3ww/To_Their_Door_Buttery_Podcast_-_EP04bqnhz.mp3' },
  { ep: 5, title: 'Recovery', guests: 'Resident Ryan, David Dalton (MTA coordinator, former resident 26 years ago)', audio: 'https://mcdn.podbean.com/mf/web/t6rprz/To_Their_Door_Buttery_Podcast_-_EP059umst.mp3' },
  { ep: 6, title: 'The Future', guests: 'CEO Leone Crayden, Matt follow-up, Buttery choir rendition', audio: 'https://mcdn.podbean.com/mf/web/cig98m/To_Their_Door_Buttery_Podcast_-_EP06a7tri.mp3' },
]

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function ArchivePage() {
  const [activeFilter, setActiveFilter] = useState<ArchiveCategory>('all')
  const [playingEp, setPlayingEp] = useState<number | null>(null)
  const [expandedPhoto, setExpandedPhoto] = useState<string | null>(null)

  const filtered = activeFilter === 'all'
    ? ARCHIVE_ITEMS
    : ARCHIVE_ITEMS.filter(item => item.category === activeFilter)

  return (
    <main className="bg-parchment min-h-screen">
      <Navigation />

      {/* Cinematic Hero */}
      <section className="relative h-[60vh] min-h-[450px] flex flex-col justify-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/brand/hero-archive.jpg)' }}
        />
        <div
          className="absolute inset-0 opacity-[0.06] mix-blend-multiply"
          style={{ backgroundImage: 'url(/brand/texture-paper.png)', backgroundSize: '400px' }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, rgba(10,10,9,0.94) 0%, rgba(10,10,9,0.8) 35%, rgba(10,10,9,0.5) 65%, rgba(10,10,9,0.3) 100%)',
          }}
        />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to top, rgba(10,10,9,0.88) 0%, transparent 35%)',
        }} />
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 15% 85%, rgba(125,107,61,0.1) 0%, transparent 50%)',
        }} />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-8 md:px-20 pb-16 md:pb-24 pt-32">
          <div className="max-w-3xl">
            <p className="text-[#C4A35A] text-[10px] md:text-xs font-body tracking-[0.4em] uppercase mb-5">
              The Archive
            </p>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-[90px] font-bold italic text-parchment leading-[1.05] tracking-tight mb-6">
              Every Document.<br />Every Photo.<br />Every Voice.
            </h1>
            <p className="text-parchment/50 text-lg font-body font-light max-w-xl leading-relaxed">
              Fifty years of records, reports, research, and stories — collected,
              preserved, and made accessible.
            </p>
          </div>
        </div>

        <div className="hidden lg:block absolute right-20 bottom-24 z-10">
          <p className="font-heading text-5xl font-bold text-parchment/[0.07] leading-none italic">50 years</p>
          <p className="text-parchment/[0.07] text-xs font-body tracking-widest uppercase mt-1 text-right">of records</p>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* "To Their Door" Podcast — featured section                         */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative bg-buttery-black py-20 md:py-28 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'url(/brand/texture-paper.png)', backgroundSize: '400px' }}
        />
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 30% 50%, rgba(196,163,90,0.06) 0%, transparent 60%)',
        }} />

        <div className="relative z-10 max-w-[1440px] mx-auto px-8 md:px-20">
          <div className="grid md:grid-cols-[300px_1fr] gap-12 items-start">
            {/* Podcast artwork */}
            <ScrollReveal>
              <div>
                <img
                  src="/brand/podcast-artwork.jpg"
                  alt="To Their Door — 50 years of The Buttery"
                  className="w-full shadow-2xl"
                />
                <div className="mt-6 flex items-center gap-4">
                  <img src="/brand/podcast-hosts.jpg" alt="George Catsi & Mandy Nolan" className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <p className="text-parchment text-sm font-body font-medium">Hosted by</p>
                    <p className="text-parchment/50 text-xs font-body">George Catsi &amp; Mandy Nolan</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Episodes */}
            <div>
              <ScrollReveal>
                <p className="text-[#C4A35A] text-[10px] font-body tracking-[0.4em] uppercase mb-3">
                  50th Anniversary Podcast
                </p>
                <h2 className="font-heading text-3xl md:text-4xl font-bold italic text-parchment mb-3">
                  To Their Door
                </h2>
                <p className="text-parchment/50 text-sm font-body font-light max-w-xl leading-relaxed mb-8">
                  Six episodes of oral history. Founders, residents, staff who stayed for decades,
                  alumni who came back to help, and a special Buttery choir rendition.
                </p>
              </ScrollReveal>

              <div className="space-y-3">
                {PODCAST_DETAIL.map((ep, i) => (
                  <ScrollReveal key={ep.ep} delay={i * 60}>
                    <div className="border border-parchment/10 bg-parchment/[0.03] p-5 hover:border-parchment/20 transition-colors">
                      <div className="flex items-start gap-4">
                        <button
                          onClick={() => setPlayingEp(playingEp === ep.ep ? null : ep.ep)}
                          className="w-10 h-10 rounded-full bg-[#C4A35A]/20 flex items-center justify-center flex-shrink-0 hover:bg-[#C4A35A]/30 transition-colors"
                        >
                          {playingEp === ep.ep ? (
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                              <rect x="2" y="1" width="4" height="12" rx="1" fill="#C4A35A" />
                              <rect x="8" y="1" width="4" height="12" rx="1" fill="#C4A35A" />
                            </svg>
                          ) : (
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                              <path d="M3 1.5L12 7L3 12.5V1.5Z" fill="#C4A35A" />
                            </svg>
                          )}
                        </button>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline gap-3 mb-1">
                            <span className="text-[#C4A35A] text-xs font-body font-medium">EP {ep.ep}</span>
                            <h3 className="text-parchment font-heading text-lg font-semibold">{ep.title}</h3>
                          </div>
                          <p className="text-parchment/40 text-xs font-body leading-relaxed">{ep.guests}</p>
                        </div>
                      </div>
                      {playingEp === ep.ep && (
                        <div className="mt-4 pt-4 border-t border-parchment/10">
                          <audio controls className="w-full" autoPlay>
                            <source src={ep.audio} type="audio/mpeg" />
                          </audio>
                        </div>
                      )}
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              <ScrollReveal delay={400}>
                <a
                  href="https://thebuttery50th.podbean.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-6 text-[#C4A35A] text-sm font-body font-medium hover:text-[#C4A35A]/70 transition-colors"
                >
                  Listen on Podbean &rarr;
                </a>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Key People                                                          */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-8 md:px-20">
          <ScrollReveal>
            <p className="text-teal text-[10px] font-body tracking-[0.4em] uppercase mb-3">
              Key People
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal mb-3">
              The People Who Built This Place
            </h2>
            <p className="text-buttery-grey text-sm font-body font-light max-w-2xl leading-relaxed mb-12">
              From the Church Army officer who bought a disused factory, to the CEO who led its 50th anniversary,
              to the Hoodoo Gurus bassist who graduated from the program.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {KEY_PEOPLE.map((person, i) => (
              <ScrollReveal key={person.name} delay={i * 80}>
                <div className="bg-cream border border-buttery-grey/10 overflow-hidden h-full flex flex-col">
                  {person.image ? (
                    <div className="aspect-[4/3] overflow-hidden bg-charcoal/10">
                      <img src={person.image} alt={person.name} className="w-full h-full object-cover object-top" />
                    </div>
                  ) : (
                    <div className="aspect-[4/3] bg-charcoal flex items-center justify-center">
                      <span className="font-heading text-5xl text-parchment/15">{person.name.charAt(0)}</span>
                    </div>
                  )}
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-heading text-lg font-bold text-charcoal mb-1">{person.name}</h3>
                    <p className="text-teal text-[10px] font-body tracking-[0.15em] uppercase mb-3">{person.role}</p>
                    <p className="text-buttery-grey text-sm font-body font-light leading-relaxed flex-1">{person.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Full Archive — filterable grid                                      */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-cream py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-8 md:px-20">
          <ScrollReveal>
            <p className="text-[#8B7355] text-[10px] font-body tracking-[0.4em] uppercase mb-3">
              Complete Collection
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal mb-8">
              Browse the Archive
            </h2>
          </ScrollReveal>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 border-b border-buttery-grey/10 pb-6">
            {FILTER_TABS.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveFilter(tab.key)}
                className={`px-5 py-2 text-xs font-body font-medium tracking-[0.1em] uppercase transition-all ${
                  activeFilter === tab.key
                    ? 'bg-buttery-black text-parchment'
                    : 'bg-parchment text-buttery-grey hover:bg-buttery-grey/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="text-buttery-grey font-body text-sm mb-8">
            {filtered.length} item{filtered.length !== 1 ? 's' : ''}
          </p>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, i) => {
              const colors = TYPE_COLORS[item.type] || { bg: 'bg-buttery-grey/10', text: 'text-buttery-grey' }
              const hasImage = !!item.image
              const hasUrl = !!item.url

              return (
                <ScrollReveal key={`${item.title}-${i}`} delay={Math.min(i * 30, 300)}>
                  <div className="bg-parchment border border-buttery-grey/10 overflow-hidden h-full flex flex-col group">
                    {/* Image */}
                    {hasImage && (
                      <div
                        className="aspect-[16/9] overflow-hidden bg-charcoal/10 cursor-pointer relative"
                        onClick={() => setExpandedPhoto(expandedPhoto === item.image ? null : item.image!)}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-buttery-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    )}

                    <div className="p-5 flex-1 flex flex-col">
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
                      {hasUrl && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-teal font-body text-sm font-medium hover:text-teal/80 transition-colors self-start"
                        >
                          View Source &rarr;
                        </a>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Still Searching — gaps & calls to action                            */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative bg-charcoal py-20 md:py-28 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
          style={{ backgroundImage: 'url(/brand/texture-iron.png)', backgroundSize: '300px' }}
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-8 md:px-20">
          <ScrollReveal>
            <p className="text-[#C4A35A] text-[10px] font-body tracking-[0.4em] uppercase mb-3">
              Help Us Find
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold italic text-parchment mb-4">
              Still Searching
            </h2>
            <p className="text-parchment/50 text-base font-body font-light max-w-2xl leading-relaxed mb-12">
              We&apos;re building the most complete archive of The Buttery&apos;s history ever assembled.
              Some pieces are still missing. If you have any of these, we&apos;d love to hear from you.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Pre-1973 Photos', description: 'Photographs of the NORCO butter factory at Binna Burra before it became The Buttery. The factory operated from ~1913 to 1947. Any photos of the building, workers, or dairy operations.', era: '1913–1972' },
              { title: '"Ossie" — The Postmaster', description: 'A local postmaster who was part of the early Buttery community. Mentioned in oral histories but no written record or photograph found. Do you remember Ossie?', era: '1970s' },
              { title: 'Early Staff & Resident Photos', description: 'Photographs of staff, residents, or community activities from The Buttery\'s first two decades. Group photos, graduation ceremonies, the farm (purchased 1981), art therapy sessions.', era: '1973–1993' },
              { title: 'Newspaper Clippings', description: 'Articles from the Northern Star, Richmond River Herald, Byron Shire Echo, or other local papers covering The Buttery in its early years. Trove has limited digitised coverage.', era: '1973–1990s' },
              { title: 'Video Footage', description: 'Any film or video footage from The Buttery — the 50th gala dinner, open days, interviews, graduation ceremonies, community events, or the 2025 open day.', era: 'Any era' },
              { title: 'The Halfway Houses', description: 'Photos or records from The Buttery\'s halfway houses — Artarmon (opened 1983) and Byron Bay. These transitional residences were a key part of the early program.', era: '1983–present' },
            ].map((gap, i) => (
              <ScrollReveal key={gap.title} delay={i * 80}>
                <div className="border border-parchment/10 border-dashed p-6 h-full">
                  <div className="flex items-baseline justify-between mb-3">
                    <h3 className="font-heading text-lg font-bold text-parchment">{gap.title}</h3>
                    <span className="text-parchment/30 text-xs font-body flex-shrink-0 ml-3">{gap.era}</span>
                  </div>
                  <p className="text-parchment/50 text-sm font-body font-light leading-relaxed">{gap.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={500}>
            <div className="mt-12 text-center">
              <a
                href="mailto:hello@thebuttery.org.au?subject=I%20have%20something%20for%20the%20archive"
                className="inline-block border border-parchment/30 text-parchment text-[11px] font-body tracking-[0.2em] uppercase px-10 py-4 hover:bg-parchment/10 transition-all duration-300"
              >
                Share What You Have
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Paul Kelly / To Her Door                                            */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative bg-buttery-black py-20 md:py-28 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'url(/brand/texture-paper.png)', backgroundSize: '400px' }}
        />
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(196,163,90,0.05) 0%, transparent 60%)',
        }} />

        <div className="relative z-10 max-w-[1440px] mx-auto px-8 md:px-20">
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

      {/* Photo lightbox overlay */}
      {expandedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-buttery-black/95 flex items-center justify-center p-8 cursor-pointer"
          onClick={() => setExpandedPhoto(null)}
        >
          <img src={expandedPhoto} alt="" className="max-w-full max-h-full object-contain" />
          <button className="absolute top-8 right-8 text-parchment/60 hover:text-parchment text-sm font-body tracking-widest uppercase">
            Close
          </button>
        </div>
      )}

      <Footer />
    </main>
  )
}
