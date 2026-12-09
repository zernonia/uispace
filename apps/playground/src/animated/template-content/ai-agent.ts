// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Lumen: an AI research agent. Replace the brand, the copy and the numbers.
import type { ScrollFeature } from '@uiverse/core/blocks/features-scroll'
import type { CompareRow } from '@uiverse/core/blocks/features-compare'
import type { MegaMenu } from '@uiverse/core/blocks/navbar-mega'
import type { FooterColumn } from '@uiverse/core/blocks/footer-newsletter'
import type { Platform } from '@uiverse/core/blocks/cta-download'
import type { BentoTile } from '@uiverse/core/blocks/features-bento'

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

export const labs = ['Arclight Bio', 'Meridian Capital', 'Halden & Rowe', 'Northwind', 'Quillstone', 'Oakwell Health', 'Parallax', 'Sundial']

export const steps: ScrollFeature[] = [
  { id: 'ask', title: 'Ask a real question', text: 'Not a keyword. “Which battery chemistries could replace cobalt by 2030, and who is funding them?”', hue: 280, stat: '1 question' },
  { id: 'read', title: 'Lumen reads everything', text: 'Papers, filings, patents and the open web, in parallel, keeping notes on what disagrees.', hue: 230, stat: '412 sources' },
  { id: 'argue', title: 'It argues with itself', text: 'A second agent tries to break every claim. What survives goes in the report.', hue: 320, stat: '37 checks' },
  { id: 'cite', title: 'You get a cited brief', text: 'Two pages, every sentence linked to the line it came from. Click to see the source.', hue: 180, stat: '2 pages' },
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

export const platforms: Platform[] = [
  { id: 'mac', label: 'macOS', detail: 'Apple silicon · 92 MB' },
  { id: 'win', label: 'Windows', detail: 'Windows 11 · 104 MB' },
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
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "14px"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.179 285), oklch(0.8 0.179 285)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 285), oklch(0.2 0.05 285)); --ui-ring: light-dark(oklch(0.52 0.179 285 / 0.24), oklch(0.8 0.179 285 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.179 285 / 0.7), oklch(0.8 0.179 285 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 14px"
