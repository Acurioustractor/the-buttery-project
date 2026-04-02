/**
 * The Buttery — Media Upload & Tagging
 *
 * Curates scraped content, uploads to Supabase storage,
 * creates media_asset records with era/chapter/type tags.
 *
 * Usage: npx tsx scripts/upload-media.ts
 */

import { createClient } from '@supabase/supabase-js'
import { readFileSync, readdirSync, statSync } from 'fs'
import { join, extname, basename } from 'path'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!
const supabase = createClient(SUPABASE_URL, SERVICE_KEY)

const ORG_ID = '94f4d7f1-9334-48db-953f-12b2c042309b'
const TENANT_ID = '5f1314c1-ffe9-4d8f-944b-6cdf02d4b943'
// Use valid bucket names per DB constraint: media, cultural, documents, thumbnails, temp
const BUCKET_MAP: Record<string, string> = {
  image: 'media',
  audio: 'media',
  video: 'media',
  document: 'documents',
  article: 'documents',
}

const SCRAPED_DIR = join(__dirname, '../../empathy-ledger-v2/docs/orgs/the-buttery/scraped')

// Paul Kelly lyric chapters — each piece of media gets tagged to a chapter
type Chapter = 'separation' | 'the_buttery' | 'the_letter' | 'sounded_better' | 'sent_the_fare' | 'to_her_door'

const CHAPTERS: Record<Chapter, { lyric: string; theme: string }> = {
  separation: { lyric: 'Was a year since he\'d seen her', theme: 'The history — what came before' },
  the_buttery: { lyric: 'He went to the Buttery, stayed about a year', theme: 'The place, the people, the work' },
  the_letter: { lyric: 'Then he wrote a letter, said I want to see you', theme: 'The voices, the stories, reaching out' },
  sounded_better: { lyric: 'She thought he sounded better', theme: 'The evidence, the impact, the proof' },
  sent_the_fare: { lyric: 'She sent him up the fare', theme: 'The community support, the funding' },
  to_her_door: { lyric: 'Shaking in his seat... in a silvertop to her door', theme: 'The homecoming, what\'s next' },
}

type Era = 'industrial' | 'counterculture' | 'therapeutic' | 'expansion' | 'crisis' | 'future'

interface MediaItem {
  localPath: string
  title: string
  description: string
  mediaType: 'image' | 'document' | 'audio' | 'video' | 'article'
  era: Era
  chapter: Chapter
  year?: number
  tags: string[]
  sourceUrl?: string
  credit?: string
}

// Curated media items — the best of what we scraped
const CURATED_MEDIA: MediaItem[] = [
  // === IMAGES ===
  {
    localPath: 'images/news_bangalow-herald-50-years_Buttery-photo1.jpg',
    title: 'The Buttery — 50 Years',
    description: 'The Buttery facility at Binna Burra, photographed for the 50th anniversary in 2023.',
    mediaType: 'image', era: 'crisis', chapter: 'the_buttery', year: 2023,
    tags: ['facility', 'binna-burra', '50th-anniversary', 'building'],
    sourceUrl: 'https://www.bangalowherald.com.au/index.php/2023/09/01/the-buttery-50-years-of-saving-lives/',
    credit: 'Bangalow Herald',
  },
  {
    localPath: 'images/news_bangalow-herald-50-years_John-McKnight.jpg',
    title: 'Reverend John McKnight — Founder',
    description: 'Rev. John McKnight, Church Army Officer who purchased the old butter factory in 1972 and founded The Buttery in 1973.',
    mediaType: 'image', era: 'counterculture', chapter: 'separation', year: 1973,
    tags: ['founder', 'john-mcknight', 'historical', 'portrait'],
    sourceUrl: 'https://www.bangalowherald.com.au/index.php/2023/09/01/the-buttery-50-years-of-saving-lives/',
    credit: 'Bangalow Herald',
  },
  {
    localPath: 'images/news_bangalow-herald-50-years_Will-Buttery-768x1024.jpeg',
    title: 'The Buttery Community',
    description: 'Life at The Buttery — the therapeutic community in action at Binna Burra.',
    mediaType: 'image', era: 'therapeutic', chapter: 'the_buttery',
    tags: ['community', 'residential', 'people'],
    credit: 'Bangalow Herald',
  },
  {
    localPath: 'images/news_bangalow-herald-50-years_Screen-Shot-2023-08-31-at-10.49.55-am.png',
    title: 'The Buttery — Bangalow Herald Feature',
    description: 'Feature article image from the Bangalow Herald\'s 50th anniversary coverage.',
    mediaType: 'image', era: 'crisis', chapter: 'the_buttery', year: 2023,
    tags: ['media', 'press', '50th-anniversary'],
    credit: 'Bangalow Herald',
  },
  {
    localPath: 'images/partner_safe-haven-north-coast_safe-haven-3-1024x678.png',
    title: 'Safe Haven North Coast',
    description: 'Safe Haven crisis hub — free, no-appointment mental health support launched after the 2022 Northern Rivers floods.',
    mediaType: 'image', era: 'crisis', chapter: 'sent_the_fare', year: 2022,
    tags: ['safe-haven', 'crisis', 'mental-health', 'floods'],
    sourceUrl: 'https://safehavennc.org.au/',
    credit: 'Safe Haven North Coast',
  },
  {
    localPath: 'images/partner_safe-haven-north-coast_safe-haven-1-1024x680.png',
    title: 'Safe Haven Hub Interior',
    description: 'Inside a Safe Haven hub — calm, welcoming spaces for people in distress.',
    mediaType: 'image', era: 'crisis', chapter: 'sent_the_fare', year: 2022,
    tags: ['safe-haven', 'interior', 'crisis-support'],
    credit: 'Safe Haven North Coast',
  },
  {
    localPath: 'images/partner_safe-haven-north-coast_SafeHaven-Logo-768x246.jpg',
    title: 'Safe Haven North Coast Logo',
    description: 'Logo for the Safe Haven crisis hub network operated by The Buttery.',
    mediaType: 'image', era: 'crisis', chapter: 'sent_the_fare',
    tags: ['logo', 'safe-haven', 'branding'],
    credit: 'Safe Haven North Coast',
  },
  {
    localPath: 'images/partner_hnc-2022-floods_lismore-health-precinct-flood-response.png',
    title: 'Lismore Floods 2022',
    description: 'The Lismore health precinct during the catastrophic 2022 Northern Rivers floods that prompted the Safe Haven response.',
    mediaType: 'image', era: 'crisis', chapter: 'separation', year: 2022,
    tags: ['floods', 'lismore', 'disaster', '2022'],
    credit: 'Healthy North Coast',
  },
  {
    localPath: 'images/partner_hnc-safe-havens-extended-2026_Safe-Havens-2026-Extension.jpg',
    title: 'Safe Havens Extended to 2026',
    description: '$1.1 million funding extension secures Safe Haven hubs in Lismore, Murwillumbah, and Mullumbimby until June 2026.',
    mediaType: 'image', era: 'crisis', chapter: 'sent_the_fare', year: 2025,
    tags: ['safe-haven', 'funding', 'extension', 'announcement'],
    credit: 'Healthy North Coast',
  },

  // === ANNUAL REPORTS (PDFs) ===
  {
    localPath: 'pdfs/Annual-Report-Digital-1.pdf',
    title: 'Annual Report 2024-25',
    description: 'The Buttery\'s latest annual report — 10,009 participants, 128 staff, 18 programs.',
    mediaType: 'document', era: 'crisis', chapter: 'sounded_better', year: 2025,
    tags: ['annual-report', 'financials', 'governance', 'outcomes'],
  },
  {
    localPath: 'pdfs/2023-2024-Annual-Report-The-Buttery.pdf',
    title: 'Annual Report 2023-24',
    description: 'Annual report covering the 50th anniversary year.',
    mediaType: 'document', era: 'crisis', chapter: 'sounded_better', year: 2024,
    tags: ['annual-report', '50th-anniversary'],
  },
  {
    localPath: 'pdfs/Annual-Report-2022-2023.pdf',
    title: 'Annual Report 2022-23',
    description: 'Annual report from the year of the floods and Safe Haven launch.',
    mediaType: 'document', era: 'crisis', chapter: 'sounded_better', year: 2023,
    tags: ['annual-report', 'floods', 'safe-haven'],
  },
  {
    localPath: 'pdfs/annual-report-2020-21.pdf',
    title: 'Annual Report 2020-21',
    description: 'Operations during COVID-19 and pre-flood period.',
    mediaType: 'document', era: 'expansion', chapter: 'sounded_better', year: 2021,
    tags: ['annual-report', 'covid'],
  },
  {
    localPath: 'pdfs/annual-report-2019-20.pdf',
    title: 'Annual Report 2019-20',
    description: 'Growth phase and Buttery Private social enterprise development.',
    mediaType: 'document', era: 'expansion', chapter: 'sounded_better', year: 2020,
    tags: ['annual-report', 'buttery-private'],
  },
  {
    localPath: 'pdfs/annual-report-2018-19.pdf',
    title: 'Annual Report 2018-19',
    description: 'Program expansion and community outreach growth.',
    mediaType: 'document', era: 'expansion', chapter: 'sounded_better', year: 2019,
    tags: ['annual-report'],
  },
  {
    localPath: 'pdfs/The-Buttery-Annual-Report-2017-2018.pdf',
    title: 'Annual Report 2017-18',
    description: 'The year The Buttery Private launched as a social enterprise.',
    mediaType: 'document', era: 'expansion', chapter: 'sounded_better', year: 2018,
    tags: ['annual-report', 'buttery-private', 'social-enterprise'],
  },

  // === RESEARCH & EVALUATIONS ===
  {
    localPath: 'pdfs/Therapeutic-Community-Participant-web.pdf',
    title: 'TC Participant Outcomes 2025',
    description: 'Mixed-methods evaluation of the Therapeutic Community program — 85% recommendation rate, areas for improvement identified.',
    mediaType: 'document', era: 'crisis', chapter: 'sounded_better', year: 2025,
    tags: ['research', 'outcomes', 'evaluation', 'tc-model'],
  },
  {
    localPath: 'pdfs/Safe-Haven-Evaluation-Digital.pdf',
    title: 'Safe Haven North Coast Evaluation 2025',
    description: '18,950 individuals supported, 96.6% satisfaction, associated with reduced ED presentations.',
    mediaType: 'document', era: 'crisis', chapter: 'sounded_better', year: 2025,
    tags: ['research', 'safe-haven', 'evaluation', 'floods'],
  },
  {
    localPath: 'pdfs/ndarc-tr018-buttery-1978-1992.pdf',
    title: 'NDARC Technical Report TR.018',
    description: 'National Drug and Alcohol Research Centre analysis of 1,219 admissions to The Buttery from 1978-1992.',
    mediaType: 'document', era: 'therapeutic', chapter: 'sounded_better', year: 1992,
    tags: ['research', 'ndarc', 'historical', 'admissions-data'],
  },
  {
    localPath: 'pdfs/uow-recovery-abstinence-prangley.pdf',
    title: 'Recovery Beyond Abstinence — UOW Study',
    description: 'Tarran Prangley\'s qualitative study showing recovery encompasses self-worth, employment, and community reintegration.',
    mediaType: 'document', era: 'expansion', chapter: 'sounded_better', year: 2018,
    tags: ['research', 'uow', 'recovery', 'abstinence'],
  },

  // === GOVERNMENT & POLICY ===
  {
    localPath: 'pdfs/nsw-parliament-health-transcript-2018.pdf',
    title: 'NSW Parliament Health Committee Transcript',
    description: 'Leone Crayden\'s testimony on drug policy, criminal justice intersection, and funding inequity.',
    mediaType: 'document', era: 'expansion', chapter: 'sent_the_fare', year: 2018,
    tags: ['policy', 'parliament', 'testimony', 'leone-crayden', 'advocacy'],
  },
  {
    localPath: 'pdfs/nsw-drug-summit-2024-appendix.pdf',
    title: 'NSW Drug Summit 2024 — Appendix',
    description: 'The Buttery\'s contribution to the 2024 NSW Drug Summit policy discussions.',
    mediaType: 'document', era: 'crisis', chapter: 'sent_the_fare', year: 2024,
    tags: ['policy', 'drug-summit', 'advocacy'],
  },
  {
    localPath: 'pdfs/nsw-ice-inquiry-buttery-testimony.pdf',
    title: 'NSW Ice Inquiry — Buttery Testimony',
    description: 'Expert testimony on methamphetamine impacts and the role of residential rehabilitation.',
    mediaType: 'document', era: 'expansion', chapter: 'sent_the_fare', year: 2020,
    tags: ['policy', 'ice-inquiry', 'testimony', 'methamphetamine'],
  },

  // === HERITAGE ===
  {
    localPath: 'pdfs/byron-shire-thematic-history.pdf',
    title: 'Byron Shire Heritage Study — Thematic History',
    description: 'Historical record of the Binna Burra butter factory, NORCO operations, and the site\'s transformation.',
    mediaType: 'document', era: 'industrial', chapter: 'separation',
    tags: ['heritage', 'history', 'norco', 'butter-factory', 'byron-shire'],
  },
]

async function ensureBucket() {
  const { data: buckets } = await supabase.storage.listBuckets()
  if (!buckets?.find(b => b.name === BUCKET)) {
    const { error } = await supabase.storage.createBucket(BUCKET, { public: true })
    if (error) console.error('Bucket creation error:', error.message)
    else console.log(`Created bucket: ${BUCKET}`)
  } else {
    console.log(`Bucket exists: ${BUCKET}`)
  }
}

async function uploadAndTag(item: MediaItem) {
  const fullPath = join(SCRAPED_DIR, item.localPath)

  try {
    statSync(fullPath)
  } catch {
    console.error(`  [SKIP] File not found: ${item.localPath}`)
    return null
  }

  const fileBuffer = readFileSync(fullPath)
  const ext = extname(item.localPath)
  const bucket = BUCKET_MAP[item.mediaType] || 'media'
  const storagePath = `buttery/${item.era}/${basename(item.localPath)}`

  const mimeMap: Record<string, string> = {
    '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
    '.webp': 'image/webp', '.gif': 'image/gif', '.pdf': 'application/pdf',
    '.mp3': 'audio/mpeg', '.mp4': 'video/mp4',
  }
  const contentType = mimeMap[ext.toLowerCase()] || 'application/octet-stream'

  // Upload to storage
  const { error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(storagePath, fileBuffer, { contentType, upsert: true })

  if (uploadError) {
    console.error(`  [UPLOAD FAIL] ${item.title}: ${uploadError.message}`)
    return null
  }

  const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(storagePath)
  const publicUrl = urlData.publicUrl

  // Create media_asset record
  const { data, error } = await supabase.from('media_assets').insert({
    organization_id: ORG_ID,
    tenant_id: TENANT_ID,
    uploader_id: '1fea409d-bfeb-4ab4-b1a5-ff9090516677',
    title: item.title,
    description: item.description,
    alt_text: item.description,
    media_type: item.mediaType,
    url: publicUrl,
    cdn_url: publicUrl,
    storage_bucket: bucket,
    storage_path: storagePath,
    file_type: contentType,
    file_size: fileBuffer.length,
    original_filename: basename(item.localPath),
    filename: basename(item.localPath),
    source_url: item.sourceUrl || null,
    source_type: 'scraped',
    caption: item.description,
    cultural_tags: item.tags,
    status: 'completed',
    processing_status: 'completed',
    visibility: 'public',
    privacy_level: 'public',
    attribution_text: item.credit || null,
    metadata: {
      era: item.era,
      chapter: item.chapter,
      chapter_lyric: CHAPTERS[item.chapter].lyric,
      chapter_theme: CHAPTERS[item.chapter].theme,
      year: item.year || null,
      tags: item.tags,
      buttery_project: true,
    },
  }).select('id, title').single()

  if (error) {
    console.error(`  [DB FAIL] ${item.title}: ${error.message}`)
    return null
  }

  console.log(`  [OK] ${item.title} → ${data.id}`)
  return data
}

async function main() {
  console.log('\n=== THE BUTTERY — MEDIA UPLOAD & TAGGING ===\n')

  let success = 0, failed = 0

  for (const item of CURATED_MEDIA) {
    console.log(`Uploading: ${item.title}`)
    const result = await uploadAndTag(item)
    if (result) success++
    else failed++
  }

  // Also add the podcast episodes as media assets (audio URLs, no file upload needed)
  console.log('\n--- Podcast Episodes ---')
  const episodes = [
    { ep: 1, title: 'To Their Door — Ep 1: The Origins', url: 'https://mcdn.podbean.com/mf/web/zhazq2/To_Their_Door_Buttery_Podcast_-_EP01a6ye3.mp3' },
    { ep: 2, title: 'To Their Door — Ep 2: The 1980s', url: 'https://mcdn.podbean.com/mf/web/9mid8i/To_Their_Door_Buttery_Podcast_-_EP02a54h6.mp3' },
    { ep: 3, title: 'To Their Door — Ep 3: Intake & Leadership', url: 'https://mcdn.podbean.com/mf/web/8w5shk/To_Their_Door_Buttery_Podcast_-_EP03avml0.mp3' },
    { ep: 4, title: 'To Their Door — Ep 4: Alumni Reflections', url: 'https://mcdn.podbean.com/mf/web/btp3ww/To_Their_Door_Buttery_Podcast_-_EP04bqnhz.mp3' },
    { ep: 5, title: 'To Their Door — Ep 5: Maintenance to Abstinence', url: 'https://mcdn.podbean.com/mf/web/t6rprz/To_Their_Door_Buttery_Podcast_-_EP059umst.mp3' },
    { ep: 6, title: 'To Their Door — Ep 6: The Future Vision', url: 'https://mcdn.podbean.com/mf/web/cig98m/To_Their_Door_Buttery_Podcast_-_EP06a7tri.mp3' },
  ]

  for (const ep of episodes) {
    const chapter: Chapter = ep.ep <= 2 ? 'separation' : ep.ep <= 4 ? 'the_letter' : 'to_her_door'
    const { data, error } = await supabase.from('media_assets').insert({
      organization_id: ORG_ID,
      tenant_id: TENANT_ID,
      uploader_id: '1fea409d-bfeb-4ab4-b1a5-ff9090516677',
      title: ep.title,
      description: `Episode ${ep.ep} of the "To Their Door" documentary podcast, produced for The Buttery's 50th anniversary.`,
      alt_text: ep.title,
      original_filename: `EP${String(ep.ep).padStart(2,'0')}.mp3`,
      filename: `EP${String(ep.ep).padStart(2,'0')}.mp3`,
      media_type: 'audio',
      file_size: 65000000,
      file_type: 'audio/mpeg',
      storage_bucket: 'media',
      storage_path: `buttery/podcast/EP${String(ep.ep).padStart(2,'0')}.mp3`,
      url: ep.url,
      cdn_url: ep.url,
      source_type: 'podcast',
      source_url: 'https://thebuttery50th.podbean.com/',
      cultural_tags: ['podcast', 'to-their-door', '50th-anniversary', 'oral-history'],
      status: 'completed',
      processing_status: 'completed',
      visibility: 'public',
      privacy_level: 'public',
      attribution_text: 'Authentic You Media / Dr. George Catsi & Mandy Nolan',
      metadata: {
        era: ep.ep <= 2 ? 'counterculture' : ep.ep <= 4 ? 'therapeutic' : 'crisis',
        chapter,
        chapter_lyric: CHAPTERS[chapter].lyric,
        episode_number: ep.ep,
        buttery_project: true,
      },
    }).select('id, title').single()

    if (error) console.error(`  [FAIL] ${ep.title}: ${error.message}`)
    else { console.log(`  [OK] ${ep.title} → ${data.id}`); success++ }
  }

  // Add Paul Kelly "To Her Door" as a special media asset
  console.log('\n--- Cultural Artifacts ---')
  const { data: paulData, error: paulError } = await supabase.from('media_assets').insert({
    organization_id: ORG_ID,
    tenant_id: TENANT_ID,
    uploader_id: '1fea409d-bfeb-4ab4-b1a5-ff9090516677',
    original_filename: 'to-her-door-1987.mp3',
    filename: 'to-her-door-1987.mp3',
    alt_text: 'Paul Kelly - To Her Door (1987) - The song that made The Buttery a household name',
    file_size: 0,
    file_type: 'audio/mpeg',
    storage_bucket: 'cultural',
    storage_path: 'buttery/cultural/to-her-door-1987.mp3',
    title: '"To Her Door" — Paul Kelly and the Coloured Girls (1987)',
    description: 'The song that embedded The Buttery into the Australian national consciousness. Reached #14 on the charts, won the 1988 ARIA Award for Best Video. The lyrics serve as the narrative spine of The Buttery\'s story.',
    media_type: 'audio',
    source_type: 'cultural',
    cultural_tags: ['paul-kelly', 'to-her-door', 'song', 'cultural-landmark', '1987', 'aria-award'],
    status: 'completed',
    processing_status: 'completed',
    visibility: 'public',
    privacy_level: 'public',
    attribution_text: 'Paul Kelly and the Coloured Girls, 1987. ARIA Award Best Video (dir. Claudia Castle)',
    metadata: {
      era: 'therapeutic',
      chapter: 'to_her_door',
      chapter_lyric: 'Shaking in his seat... in a silvertop to her door',
      year: 1987,
      lyrics_excerpt: 'How he loved her, how he missed her. His mother said to him, come on now it\'s for the best. How he loved her, how he missed her. He packed his bag and headed west. Was a year since he\'d seen her. He went to the Buttery, stayed about a year. Then he wrote a letter, said I want to see you. She thought he sounded better, she sent him up the fare. He came down on a Monday, shaking in his seat. Riding through the streets, in a silvertop, to her door.',
      chart_position: 14,
      aria_award: 'Best Video 1988',
      director: 'Claudia Castle',
      buttery_project: true,
    },
  }).select('id, title').single()

  if (paulError) console.error(`  [FAIL] Paul Kelly: ${paulError.message}`)
  else { console.log(`  [OK] ${paulData.title} → ${paulData.id}`); success++ }

  console.log(`\n=== DONE === ${success} uploaded, ${failed} failed ===\n`)
}

main().catch(console.error)
