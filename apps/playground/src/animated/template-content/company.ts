// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Fieldnote: a small research studio's about page. Replace the people, the numbers and the words.
export const nav = [{ id: 'work', label: 'Work' }, { id: 'method', label: 'Method' }, { id: 'about', label: 'About' }, { id: 'journal', label: 'Journal' }]


export const numbers = [
  { id: 's1', value: 1240, label: 'Interviews, in person', suffix: '' },
  { id: 's2', value: 31, label: 'Countries visited' },
  { id: 's3', value: 87, label: 'Clients who came back', suffix: '%' },
  { id: 's4', value: 6, label: 'Days to first findings' },
]

export const team = [
  { id: 'm1', name: 'Imogen Hale', role: 'Founder, lead researcher', bio: 'Former ethnographer. Has interviewed farmers, surgeons and one very patient lighthouse keeper.' },
  { id: 'm2', name: 'Tariq Nasser', role: 'Research', bio: 'Runs the diary studies. Reads every entry, even the ones about lunch.' },
  { id: 'm3', name: 'Lena Sørensen', role: 'Synthesis', bio: 'Turns four hundred sticky notes into one page people actually read.' },
  { id: 'm4', name: 'Kwame Asante', role: 'Field operations', bio: 'Gets the team, the recorders and the consent forms where they need to be.' },
]

export const clients = ['Oxfam', 'Monzo', 'IKEA Foundation', 'Ordnance Survey', 'Babbel', 'Wellcome', 'NHS Digital', 'Patagonia']

export const contact = [
  { id: 'c1', label: 'Email', value: 'studio@fieldnote.co' },
  { id: 'c2', label: 'Studio', value: '14 Leonard St, London EC2A' },
  { id: 'c3', label: 'Replies', value: 'Within two working days' },
]

export const footer = [
  { id: 'studio', title: 'Studio', links: ['Work', 'Method', 'About', 'Careers'] },
  { id: 'read', title: 'Read', links: ['Journal', 'Field guides', 'Newsletter'] },
  { id: 'elsewhere', title: 'Elsewhere', links: ['LinkedIn', 'Are.na', 'Instagram'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.128 155), oklch(0.8 0.128 155))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 155), oklch(0.2 0.05 155))",
  "--ui-ring": "light-dark(oklch(0.52 0.128 155 / 0.24), oklch(0.8 0.128 155 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.128 155 / 0.7), oklch(0.8 0.128 155 / 0.8))",
  "--uv-chart-1": "var(--ui-primary)",
  "--uv-focus": "var(--ui-primary)",
  "--ui-radius": "4px",
  "--ui-font-sans": "\"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.128 155), oklch(0.8 0.128 155)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 155), oklch(0.2 0.05 155)); --ui-ring: light-dark(oklch(0.52 0.128 155 / 0.24), oklch(0.8 0.128 155 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.128 155 / 0.7), oklch(0.8 0.128 155 / 0.8)); --uv-chart-1: var(--ui-primary); --uv-focus: var(--ui-primary); --ui-radius: 4px; --ui-font-sans: \"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
