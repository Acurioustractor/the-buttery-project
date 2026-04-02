export interface TimelineEvent {
  year: number
  title: string
  description: string
  era: 'industrial' | 'counterculture' | 'therapeutic' | 'expansion' | 'crisis' | 'future'
  type: 'milestone' | 'cultural' | 'program' | 'crisis' | 'policy'
  media?: {
    type: 'image' | 'audio' | 'video' | 'document' | 'song'
    url?: string
    caption?: string
    credit?: string
  }
  quote?: {
    text: string
    attribution: string
  }
  detail?: string
}

export const ERAS = {
  industrial: {
    label: 'The Butter Factory',
    color: '#8B7355',
    years: '1912–1972',
    texture: 'sepia',
  },
  counterculture: {
    label: 'The Churn',
    color: '#D4A574',
    years: '1973–1979',
    texture: 'warm',
  },
  therapeutic: {
    label: 'The Therapeutic Community',
    color: '#0092B9',
    years: '1980–2016',
    texture: 'modern',
  },
  expansion: {
    label: 'Growth & Innovation',
    color: '#2D8B6F',
    years: '2017–2021',
    texture: 'modern',
  },
  crisis: {
    label: 'Floods & Safe Haven',
    color: '#4A6FA5',
    years: '2022–2025',
    texture: 'modern',
  },
  future: {
    label: 'The Next Chapter',
    color: '#C4A35A',
    years: '2026+',
    texture: 'future',
  },
}

export const TIMELINE_EVENTS: TimelineEvent[] = [
  // THE BUTTER FACTORY ERA
  {
    year: 1912,
    title: 'The Butter Factory is Built',
    description: 'A hardwood timber and corrugated iron butter factory rises in Binna Burra, becoming the economic nucleus for dairy farmers across Binna Burra, Bangalow, and Newrybar districts.',
    era: 'industrial',
    type: 'milestone',
    detail: 'The factory processed cream from surrounding farms, connecting the rural community through cooperative enterprise.',
  },
  {
    year: 1924,
    title: 'NORCO Amalgamation',
    description: 'Shareholders approve joining the Northern Coast Cooperative Company (NORCO), part of a broader consolidation of the Australian dairy industry.',
    era: 'industrial',
    type: 'milestone',
  },
  {
    year: 1937,
    title: 'Casein Factory Added',
    description: 'Major renovation and expansion — a casein factory is added, signalling peak industrial output for the Binna Burra facility.',
    era: 'industrial',
    type: 'milestone',
  },
  {
    year: 1947,
    title: 'NORCO Closes the Factory',
    description: 'Post-war economic shifts render the facility redundant. The NORCO board closes Binna Burra in December. The building sits dormant for over two decades.',
    era: 'industrial',
    type: 'milestone',
    detail: 'A 1947 Trove report confirms the decision: Norco butter factories including Binna Burra would close as manufacturing was centralised.',
  },

  // THE COUNTERCULTURE ERA
  {
    year: 1972,
    title: 'Rev. McKnight Buys the Factory',
    description: 'Reverend John McKnight, a Church Army Officer from the Anglican parish of Ballina, purchases the old butter factory with a vision for community outreach.',
    era: 'counterculture',
    type: 'milestone',
    quote: {
      text: 'McKnight conceived the idea of a Christian ministry that would serve as a base for outreach into Nimbin, Mullumbimby, and Lismore.',
      attribution: 'The Buttery History',
    },
  },
  {
    year: 1973,
    title: 'The Aquarius Festival & The Churn',
    description: 'The Aquarius Festival in nearby Nimbin draws thousands of counter-cultural youth who stay in the Northern Rivers. McKnight opens "The Churn" — a drop-in refuge offering shelter, food, and guidance. The Buttery is born.',
    era: 'counterculture',
    type: 'milestone',
    detail: 'The name "The Buttery" was adopted as a direct nod to the site\'s industrial heritage. The facility was supported by Ossie, the Binna Burra postmaster.',
  },
  {
    year: 1976,
    title: 'Pivot to Therapeutic Community',
    description: 'Thousands of transient individuals passing through annually — the severity of drug dependence forces a fundamental pivot from youth refuge to formal Therapeutic Community dedicated to substance abuse treatment.',
    era: 'counterculture',
    type: 'milestone',
  },
  {
    year: 1978,
    title: 'First Government Grant',
    description: 'The NSW Government awards The Buttery its first operational grant, formally recognising its role in the public health system.',
    era: 'counterculture',
    type: 'policy',
  },

  // THE THERAPEUTIC COMMUNITY ERA
  {
    year: 1980,
    title: 'First AGM & First Graduate',
    description: 'The Buttery holds its first official Annual General Meeting in August and celebrates its first fully rehabilitated participant, who receives a graduation medal.',
    era: 'therapeutic',
    type: 'milestone',
  },
  {
    year: 1981,
    title: 'The Farm',
    description: 'An adjacent 17-hectare farm is purchased to provide transitional accommodation for participants in the later stages of recovery.',
    era: 'therapeutic',
    type: 'milestone',
  },
  {
    year: 1982,
    title: '12-Step Philosophy Introduced',
    description: 'New clinical staff formally integrate the 12-Step philosophy alongside the Therapeutic Community model — creating the hybrid approach that defines The Buttery to this day.',
    era: 'therapeutic',
    type: 'program',
  },
  {
    year: 1986,
    title: 'Rick Grossman Attends',
    description: 'Hoodoo Gurus and Divinyls bassist Rick Grossman enters the residential program, later becoming a vocal advocate for The Buttery\'s work.',
    era: 'therapeutic',
    type: 'cultural',
  },
  {
    year: 1987,
    title: '"To Her Door" — Paul Kelly',
    description: 'Paul Kelly and the Coloured Girls release "To Her Door." The lyrics — "He went to the Buttery, stayed about a year" — embed The Buttery into the Australian national consciousness. The song reaches #14 on the charts and wins the 1988 ARIA Award for Best Video.',
    era: 'therapeutic',
    type: 'cultural',
    media: {
      type: 'song',
      caption: '"To Her Door" by Paul Kelly and the Coloured Girls',
      credit: 'Paul Kelly, 1987',
    },
    quote: {
      text: 'He went to the Buttery, stayed about a year. Then he wrote a letter, said I want to see you. She thought he sounded better, she sent him up the fare.',
      attribution: 'Paul Kelly, "To Her Door"',
    },
  },
  {
    year: 2007,
    title: 'Formal Charity Registration',
    description: 'The Buttery Limited is formally registered as a charity with the ACNC on December 31, recognised as a Public Benevolent Institution (PBI) with Deductible Gift Recipient status.',
    era: 'therapeutic',
    type: 'milestone',
  },

  // EXPANSION ERA
  {
    year: 2017,
    title: 'The Buttery Private Opens',
    description: 'A luxury, user-pays wellness retreat opens in Nobbys Creek — structured as a social enterprise. Surplus funds from fee-paying professionals cross-subsidise the core charity programs.',
    era: 'expansion',
    type: 'program',
    detail: 'The Buttery Private targets high-functioning professionals suffering from burnout, stress, depression, and addiction — a 4-week closed-group intensive program combining psychology, yoga, art therapy, and gourmet nutrition.',
  },
  {
    year: 2018,
    title: 'Redefining Recovery',
    description: 'University of Wollongong researcher Tarran Prangley publishes a study of former residents showing recovery encompasses far more than abstinence — self-worth, employment, community reintegration.',
    era: 'expansion',
    type: 'milestone',
    quote: {
      text: 'The Buttery acted as a critical circuit breaker in their lives, addressing severe childhood trauma, ongoing poor mental health, and recurring friction with the criminal justice system.',
      attribution: 'Tarran Prangley, University of Wollongong',
    },
  },

  // CRISIS ERA
  {
    year: 2022,
    title: 'Catastrophic Floods',
    description: 'In February and March, catastrophic floods devastate the Northern Rivers — Lismore, Woodburn, Mullumbimby. Thousands lose homes and livelihoods. Telehealth consultations surge from 300/month to 1,500+.',
    era: 'crisis',
    type: 'crisis',
  },
  {
    year: 2022,
    title: 'Safe Haven Hubs Launch',
    description: 'The Buttery is commissioned to operate Safe Haven crisis hubs across the flood zone — free, no-appointment, walk-in mental health support in Lismore, Murwillumbah, Mullumbimby, and Woodburn.',
    era: 'crisis',
    type: 'program',
    detail: 'Staffed by mental health clinicians and peer workers trained in acute intervention, offering triage for suicidal distress, emotional regulation, and connections to flood recovery assistance.',
  },
  {
    year: 2023,
    title: '50th Anniversary',
    description: 'The Buttery celebrates 50 years with a Gala dinner for 150 supporters in Tweed Heads, featuring Rick Grossman and the launch of "To Their Door" — a six-part documentary podcast.',
    era: 'crisis',
    type: 'cultural',
    media: {
      type: 'audio',
      url: 'https://thebuttery50th.podbean.com/',
      caption: '"To Their Door" — 6-part documentary podcast',
      credit: 'Authentic You Media, hosted by Dr. George Catsi and Mandy Nolan',
    },
  },
  {
    year: 2025,
    title: 'First Open Day Since 1977',
    description: 'In May, The Buttery opens its doors to the public for the first time in 48 years. Mayor Sarah Ndiaye attends. Alumni share stories of recovery. The community sees the facility — and the people — behind the name.',
    era: 'crisis',
    type: 'cultural',
    detail: 'Between July 2022 and April 2025, the Safe Haven network delivered over 18,500 hours of counselling to nearly 19,000 individuals.',
  },

  // FUTURE ERA
  {
    year: 2026,
    title: 'The Next Chapter Begins',
    description: 'A multi-million dollar vision to transform the Binna Burra site into a world-class therapeutic campus — honouring 50 years of recovery while building for the next 50.',
    era: 'future',
    type: 'milestone',
  },
]

export const KEY_PEOPLE = [
  { name: 'Rev. John McKnight', role: 'Founder', years: '1972–1980', era: 'counterculture' },
  { name: 'Andrew Biven', role: 'Acting Director', years: '1980s', era: 'therapeutic' },
  { name: 'Dr. Ross Lehrman', role: 'First Board Chair', years: '1973–', era: 'counterculture' },
  { name: 'Barry Evans', role: 'Executive', years: '31 years of service', era: 'therapeutic' },
  { name: 'Roy Dennett', role: 'Staff', years: '40+ years of service', era: 'therapeutic' },
  { name: 'David Dalton', role: 'MTA Program Coordinator', years: 'Alumnus, 26 years prior', era: 'therapeutic' },
  { name: 'Leone Crayden', role: 'CEO & NADA Board Chair', years: 'Current', era: 'crisis' },
  { name: 'Sandy Lockhart', role: 'Foundation Committee Chair', years: 'Current', era: 'expansion' },
  { name: 'Dr. Bronwyn Hudson', role: 'Clinical Governance Chair', years: 'Current', era: 'crisis' },
  { name: 'Frances Pidcock', role: 'Executive Director of Programs', years: 'Current', era: 'crisis' },
  { name: 'Annalise Mavay', role: 'Regional Manager', years: 'Current', era: 'crisis' },
]

export const PODCAST_EPISODES = [
  { ep: 1, title: 'The Origins', description: 'The 1973 inception amidst the Aquarius Festival, featuring Dr. Ross Lehrman.', url: 'https://mcdn.podbean.com/mf/web/zhazq2/To_Their_Door_Buttery_Podcast_-_EP01a6ye3.mp3' },
  { ep: 2, title: 'The 1980s', description: 'Life during professionalisation, featuring Rick Grossman (Hoodoo Gurus).', url: 'https://mcdn.podbean.com/mf/web/9mid8i/To_Their_Door_Buttery_Podcast_-_EP02a54h6.mp3' },
  { ep: 3, title: 'Intake & Leadership', description: 'The gravity of intake, featuring Barry Evans (31 years of service).', url: 'https://mcdn.podbean.com/mf/web/8w5shk/To_Their_Door_Buttery_Podcast_-_EP03avml0.mp3' },
  { ep: 4, title: 'Alumni Reflections', description: 'Former residents on lasting impact, with Roy Dennett (40+ years).', url: 'https://mcdn.podbean.com/mf/web/btp3ww/To_Their_Door_Buttery_Podcast_-_EP04bqnhz.mp3' },
  { ep: 5, title: 'Maintenance to Abstinence', description: 'Specialised clinical models, featuring David Dalton.', url: 'https://mcdn.podbean.com/mf/web/t6rprz/To_Their_Door_Buttery_Podcast_-_EP059umst.mp3' },
  { ep: 6, title: 'The Future Vision', description: 'CEO Leone Crayden outlines the strategic future, with The Buttery choir.', url: 'https://mcdn.podbean.com/mf/web/cig98m/To_Their_Door_Buttery_Podcast_-_EP06a7tri.mp3' },
]

export const PROGRAMS = [
  { name: 'Residential Therapeutic Community', type: 'residential', description: 'Long-term rehabilitation — group therapy, 12-Step, bio-psycho-social model. ~76% completion rate.' },
  { name: 'Maintenance to Abstinence', type: 'residential', description: '3-month ATCA-accredited program for withdrawal from opiate substitution therapies.' },
  { name: 'CORE Parent & Youth', type: 'community', description: 'Intensive day rehab for parents and young people maintaining community commitments.' },
  { name: 'Continuing Coordinated Care', type: 'community', description: 'Relapse prevention outreach — maintaining engagement, reducing consumption, improving health.' },
  { name: 'Gambling Counselling', type: 'community', description: 'Specialised outpatient counselling for problem gambling across the Northern Rivers.' },
  { name: 'Footprints2Wellbeing', type: 'mental-health', description: 'Mental health consortium from Tweed Heads to Port Macquarie, including Aboriginal-focused services.' },
  { name: 'HASI Plus', type: 'mental-health', description: '24/7 staffed transitional housing + psychiatric rehab in Kempsey, on Dunghutti Country.' },
  { name: 'National Redress Support', type: 'support', description: 'Trauma-informed support for survivors of institutional child sexual abuse.' },
  { name: 'Safe Haven Hubs', type: 'crisis', description: 'Free walk-in crisis support in Lismore, Murwillumbah, Mullumbimby. 18,500+ counselling hours.' },
  { name: 'The Buttery Private', type: 'enterprise', description: 'Social enterprise luxury retreat in Nobbys Creek — surplus funds cross-subsidise charity programs.' },
]
