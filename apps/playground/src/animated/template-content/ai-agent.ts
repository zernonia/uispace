// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Lumen: an AI research agent. Replace the brand, the copy and the numbers.
import type { ScrollFeature } from '@uispace/core/blocks/features-scroll'
import type { CompareRow } from '@uispace/core/blocks/features-compare'
import type { MegaMenu } from '@uispace/core/blocks/navbar-mega'
import type { FooterColumn } from '@uispace/core/blocks/footer-newsletter'
import type { AnswerQuestion } from '@uispace/core/blocks/hero-answer'
import type { BentoTile } from '@uispace/core/blocks/features-bento'

export const menus: MegaMenu[] = [
  { id: 'product', label: 'Product', items: [
    { id: 'agent', title: 'Research agent', text: 'Reads 400 sources while you make tea', hue: 280 },
    { id: 'notebook', title: 'Notebooks', text: 'Every claim linked to its source', hue: 220 },
    { id: 'api', title: 'API', text: 'Put Lumen inside your own tools', hue: 320 },
    { id: 'desktop', title: 'Desktop app', text: 'Your files never leave the laptop', hue: 180 },
  ] },
  { id: 'teams', label: 'Teams', items: [
    { id: 'analysts', title: 'Analysts', text: 'Market maps in an afternoon', hue: 40 },
    { id: 'legal', title: 'Legal', text: 'Case law with the citations checked', hue: 140 },
    { id: 'science', title: 'Science', text: 'Literature reviews you can defend', hue: 260 },
  ] },
]

// The sources are made up: replace them with real ones, linked.
export const questions: AnswerQuestion[] = [
  { id: 'cobalt', label: 'Cobalt-free batteries', question: 'Which batteries could replace cobalt by 2030?', work: '412 sources read in 9 minutes', sentences: [
    { id: 'a', text: 'Iron phosphate cells already do, in most cars built for the city.', source: 's1' },
    { id: 'b', text: 'Sodium-ion is next for storage, at about two thirds of the cost.', source: 's2' },
    { id: 'c', text: 'For long range, manganese-rich cells look closest, but they still fade too fast.', source: 's3' },
  ], sources: [
    { id: 's1', title: 'Cell chemistry in new cars', from: 'Example Energy Review, 2025', quote: 'more than half of small cars now ship without cobalt' },
    { id: 's2', title: 'Sodium-ion at grid scale', from: 'Example Storage Report, 2026', quote: 'installed cost fell to 64% of the lithium baseline' },
    { id: 's3', title: 'Capacity fade in manganese-rich cathodes', from: 'Example Materials Journal, 2025', quote: 'a fifth of capacity was lost within 600 cycles' },
  ] },
  { id: 'trees', label: 'Street trees', question: 'How much do street trees cool a city?', work: '268 sources read in 6 minutes', sentences: [
    { id: 'a', text: 'A shaded street is two to four degrees cooler on a hot afternoon.', source: 's1' },
    { id: 'b', text: 'Most of that comes from shade, not from the water leaves give off.', source: 's2' },
    { id: 'c', text: 'It takes about fifteen years, so what you plant now is for 2041.', source: 's3' },
  ], sources: [
    { id: 's1', title: 'Air temperature under tree cover', from: 'Example Urban Climate, 2024', quote: 'a median difference of 2.9 °C at 3 pm' },
    { id: 's2', title: 'Shade or transpiration?', from: 'Example Forestry Letters, 2023', quote: 'shade explained 71% of the effect' },
    { id: 's3', title: 'How fast canopies close', from: 'Example City Survey, 2025', quote: 'cover became useful between years 12 and 17' },
  ] },
  { id: 'sleep', label: 'Naps', question: 'Does a short nap make up for a bad night?', work: '351 sources read in 8 minutes', sentences: [
    { id: 'a', text: 'Partly: twenty minutes brings alertness back for two or three hours.', source: 's1' },
    { id: 'b', text: 'It does not bring back memory for what you learned the day before.', source: 's2' },
    { id: 'c', text: 'After 3 pm it tends to cost you the next night too.', source: 's3' },
  ], sources: [
    { id: 's1', title: 'Short naps and reaction time', from: 'Example Sleep Studies, 2024', quote: 'the benefit held for 155 minutes on average' },
    { id: 's2', title: 'Memory after restricted sleep', from: 'Example Cognition, 2022', quote: 'recall stayed 18% lower, nap or no nap' },
    { id: 's3', title: 'Late naps and sleep onset', from: 'Example Sleep Studies, 2025', quote: 'each took 24 minutes longer to fall asleep' },
  ] },
]

export const labs = ['Arclight Bio', 'Meridian Capital', 'Halden & Rowe', 'Northwind', 'Quillstone', 'Oakwell Health', 'Parallax', 'Sundial']

export const steps: ScrollFeature[] = [
  { id: 'ask', title: 'Ask a real question', text: 'Not a keyword. “Which battery chemistries could replace cobalt by 2030, and who is funding them?”', hue: 280, stat: '1 question', lines: [{ id: 'a', label: 'Which chemistries avoid cobalt?', meta: 'question', tone: 'accent' }, { id: 'b', label: 'By 2030, in cars and storage', meta: 'scope' }, { id: 'c', label: 'Who is funding them?', meta: 'follow-up' }] },
  { id: 'read', title: 'Lumen reads everything', text: 'Papers, filings, patents and the open web, in parallel, keeping notes on what disagrees.', hue: 230, stat: '412 sources', lines: [{ id: 'a', label: 'Papers', meta: '218 read', tone: 'good' }, { id: 'b', label: 'Filings and patents', meta: '131 read', tone: 'good' }, { id: 'c', label: 'The open web', meta: '63 read', tone: 'good' }] },
  { id: 'argue', title: 'It argues with itself', text: 'A second agent tries to break every claim. What survives goes in the report.', hue: 320, stat: '37 checks', lines: [{ id: 'a', label: '“Sodium-ion is cheaper”', meta: 'holds', tone: 'good' }, { id: 'b', label: '“No cobalt by 2027”', meta: 'cut: one source', tone: 'bad' }, { id: 'c', label: '“Manganese fades fast”', meta: 'holds', tone: 'good' }] },
  { id: 'cite', title: 'You get a cited brief', text: 'Two pages, every sentence linked to the line it came from. Click to see the source.', hue: 180, stat: '2 pages', lines: [{ id: 'a', label: 'Page 1: what to bet on', meta: '19 citations' }, { id: 'b', label: 'Page 2: what could go wrong', meta: '14 citations' }, { id: 'c', label: 'Every line checked', meta: '9 min', tone: 'good' }] },
]

export const bento: BentoTile[] = [
  { id: 'b1', size: 'wide', stat: '9 min', title: 'Median report time', text: 'For questions that take an analyst two days.' },
  { id: 'b2', size: 'tall', stat: '0', title: 'Unsourced claims', text: 'If Lumen cannot cite it, it does not say it.' },
  { id: 'b3', stat: '112', title: 'Languages read', text: 'And answered in yours.' },
  { id: 'b4', stat: 'SOC 2', title: 'Type II', text: 'Your questions are not training data.' },
]

export const versus: CompareRow[] = [
  { id: 'c1', label: 'Sources read per question', us: '400+', them: '10–20' },
  { id: 'c2', label: 'Every sentence cited', us: true, them: false },
  { id: 'c3', label: 'Checks its own claims', us: true, them: false },
  { id: 'c4', label: 'Reads PDFs and filings', us: true, them: true },
  { id: 'c5', label: 'Runs on your own files', us: true, them: false },
  { id: 'c6', label: 'Answers in your language', us: true, them: true },
]

export const voices = [
  { id: 't1', quote: 'It found a 2019 patent that killed our thesis in nine minutes. Best money we spent all year.', name: 'Hana Ito', role: 'Partner, Meridian Capital' },
  { id: 't2', quote: 'The citations are the product. I click through every one, and they hold.', name: 'Dr. Amara Okafor', role: 'Research lead, Arclight Bio' },
  { id: 't3', quote: 'Our associates stopped dreading literature reviews.', name: 'James Halden', role: 'Managing partner, Halden & Rowe' },
  { id: 't4', quote: 'It disagreed with me, politely, and it was right.', name: 'Lena Fischer', role: 'Analyst, Parallax' },
]

export const plans = [
  { id: 'solo', name: 'Solo', monthly: 0, yearly: 0, blurb: 'Five reports a month.', features: ['Research agent', 'Cited briefs', 'Web and PDFs'], cta: 'Start free' },
  { id: 'pro', name: 'Pro', monthly: 40, yearly: 384, blurb: 'For people who research for a living.', features: ['Unlimited reports', 'Your own files', 'Desktop app', 'Priority compute'], featured: true, cta: 'Try Pro free' },
  { id: 'team', name: 'Team', monthly: 120, yearly: 1152, blurb: 'Shared notebooks and admin.', features: ['Everything in Pro', 'Shared notebooks', 'SSO and audit log', 'Data residency'], cta: 'Talk to us' },
]

export const faqs = [
  { id: 'q1', question: 'Does Lumen make things up?', answer: 'Every sentence links to the passage it came from, and a second agent checks each one. When sources disagree, the brief says so.' },
  { id: 'q2', question: 'Is my data used for training?', answer: 'Never. Questions and files stay in your workspace, and the desktop app can run on files that never leave your laptop.' },
  { id: 'q3', question: 'Which sources can it read?', answer: 'The open web, academic papers, patents, company filings, and anything you upload or connect: Drive, Notion and SharePoint.' },
  { id: 'q4', question: 'How long does a report take?', answer: 'Most questions take five to fifteen minutes. You can watch it work, or close the tab and get an email.' },
]

export const footer: FooterColumn[] = [
  { id: 'product', title: 'Product', links: ['Agent', 'Notebooks', 'API', 'Desktop'] },
  { id: 'company', title: 'Company', links: ['About', 'Research', 'Careers', 'Press'] },
  { id: 'trust', title: 'Trust', links: ['Security', 'Privacy', 'Status', 'Terms'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.179 285), oklch(0.8 0.179 285))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 285), oklch(0.2 0.05 285))",
  "--ui-ring": "light-dark(oklch(0.52 0.179 285 / 0.24), oklch(0.8 0.179 285 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.179 285 / 0.7), oklch(0.8 0.179 285 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "14px"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.179 285), oklch(0.8 0.179 285)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 285), oklch(0.2 0.05 285)); --ui-ring: light-dark(oklch(0.52 0.179 285 / 0.24), oklch(0.8 0.179 285 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.179 285 / 0.7), oklch(0.8 0.179 285 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 14px"
