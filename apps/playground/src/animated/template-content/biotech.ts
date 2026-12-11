// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Helixa: a gene-therapy company. Replace the numbers, the programmes and the people.
import type { ListFeature } from '@uiverse/core/blocks/features-list'
import type { Person } from '@uiverse/core/blocks/team-members'
import type { Job } from '@uiverse/core/blocks/careers-list'
import type { FeaturedPost } from '@uiverse/core/blocks/blog-featured'
// Photos are from Unsplash (images.unsplash.com); swap in your own.
const photo = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`
const face = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=320&h=320&q=75&crop=faces`

export const nav = [{ id: 'science', label: 'Science' }, { id: 'pipeline', label: 'Pipeline' }, { id: 'patients', label: 'Patients' }, { id: 'careers', label: 'Careers' }]

export const numbers = [
  { id: 'n1', value: 3, label: 'Programmes in clinical trials', suffix: '' },
  { id: 'n2', value: 214, label: 'Patients treated', suffix: '' },
  { id: 'n3', value: 1, label: 'One-time treatment', suffix: ' dose' },
  { id: 'n4', value: 96, label: 'Scientists and clinicians', suffix: '' },
]

export const programmes: ListFeature[] = [
  { id: 'p1', title: 'HLX-101 · Inherited blindness', text: 'Restores a working copy of RPE65 in the retina. Phase 3, results expected 2027.', tag: 'Phase 3' },
  { id: 'p2', title: 'HLX-204 · Sickle cell disease', text: 'Edits the patient’s own stem cells to switch foetal haemoglobin back on.', tag: 'Phase 2' },
  { id: 'p3', title: 'HLX-310 · Rare muscle disease', text: 'A smaller vector that reaches every muscle, including the heart.', tag: 'Phase 1' },
  { id: 'p4', title: 'Platform · Precise delivery', text: 'Capsids designed by machine learning and tested in the lab, every week.', tag: 'Research' },
]

export const people: Person[] = [
  { id: 'a1', name: 'Dr. Priya Nair', role: 'Chief executive', bio: 'Ran gene-therapy trials for fifteen years before founding Helixa.', location: 'Cambridge', hue: 160, avatar: face('1632765854612-9b02b6ec2b15') },
  { id: 'a2', name: 'Dr. Tom Okoro', role: 'Chief medical officer', bio: 'Haematologist; still sees patients on Thursdays.', location: 'London', hue: 200, avatar: face('1560250097-0b93528c311a') },
  { id: 'a3', name: 'Dr. Lena Wolf', role: 'Head of platform', bio: 'Builds the capsid models; also the office ping-pong champion.', location: 'Cambridge', hue: 280, avatar: face('1531746020798-e6953c6e8e04') },
  { id: 'a4', name: 'Marcus Bell', role: 'Patient advocacy', bio: 'Lives with sickle cell; makes sure every trial is designed with patients.', location: 'Boston', hue: 30, avatar: face('1629425733761-caae3b5f2e50') },
]

export const roles: Job[] = [
  { id: 'r1', title: 'Senior scientist, vector design', team: 'Platform', location: 'Cambridge', isNew: true },
  { id: 'r2', title: 'Clinical trial manager', team: 'Clinical', location: 'London' },
  { id: 'r3', title: 'Machine learning engineer', team: 'Platform', location: 'Cambridge or remote' },
  { id: 'r4', title: 'Patient community lead', team: 'Patients', location: 'Boston' },
]

export const news: FeaturedPost[] = [
  { id: 'd1', title: 'HLX-101 reaches its Phase 3 enrolment target', excerpt: 'One hundred and twenty patients across nine countries; first results in 2027.', category: 'Pipeline', date: 'Dec 1', minutes: 4, author: 'Helixa', hue: 160, image: photo('1532187863486-abf9dbad1b69', 900, 560) },
  { id: 'd2', title: 'How we design capsids with machine learning', excerpt: 'Forty million candidates, three weeks, and one that reached the heart.', category: 'Science', date: 'Nov 14', minutes: 9, author: 'Dr. Lena Wolf', hue: 280, image: photo('1628595351029-c2bf17511435', 900, 560) },
  { id: 'd3', title: 'What patients asked us to change', excerpt: 'Fewer hospital visits, clearer consent forms and travel paid upfront.', category: 'Patients', date: 'Oct 30', minutes: 6, author: 'Marcus Bell', hue: 30, image: photo('1766297246931-7b861269dab0', 900, 560) },
]

export const footer = [
  { id: 'science', title: 'Science', links: ['Platform', 'Pipeline', 'Publications', 'Partners'] },
  { id: 'patients', title: 'Patients', links: ['Clinical trials', 'Expanded access', 'Advocacy', 'Contact'] },
  { id: 'company', title: 'Company', links: ['About', 'Careers', 'Investors', 'News'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.136 165), oklch(0.8 0.136 165))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 165), oklch(0.2 0.05 165))",
  "--ui-ring": "light-dark(oklch(0.52 0.136 165 / 0.24), oklch(0.8 0.136 165 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.136 165 / 0.7), oklch(0.8 0.136 165 / 0.8))",
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "14px"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.136 165), oklch(0.8 0.136 165)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 165), oklch(0.2 0.05 165)); --ui-ring: light-dark(oklch(0.52 0.136 165 / 0.24), oklch(0.8 0.136 165 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.136 165 / 0.7), oklch(0.8 0.136 165 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 14px"
