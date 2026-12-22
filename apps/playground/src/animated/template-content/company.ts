// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Fieldnote: a small research studio's about page. Replace the people, the numbers and the words.import type { FieldNote, Finding } from '@uispace/core/blocks/hero-notes'
// Photos are from Unsplash (images.unsplash.com); swap in your own.
const photo = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`
const face = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=240&h=240&q=75&crop=faces`

export const nav = [{ id: 'work', label: 'Work' }, { id: 'method', label: 'Method' }, { id: 'about', label: 'About' }, { id: 'journal', label: 'Journal' }]

export const findings: Finding[] = [{ id: 'trust', title: 'They keep a paper copy' }, { id: 'time', title: 'It happens at the sink' }, { id: 'help', title: 'A sister does the setup' }]
export const notes: FieldNote[] = [
  { id: 'n1', text: 'Writes every dose on the calendar too', group: 'trust', who: 'Ines, 71' },
  { id: 'n2', text: 'Opens the app with wet hands', group: 'time', who: 'Marek, 38' },
  { id: 'n3', text: '“My sister put it on my phone”', group: 'help', who: 'Joan, 66' },
  { id: 'n4', text: 'Prints the screen every Sunday', group: 'trust', who: 'Ravi, 59' },
  { id: 'n5', text: 'Password is on the fridge', group: 'help', who: 'Ines, 71' },
  { id: 'n6', text: 'Pills live next to the kettle', group: 'time', who: 'Dot, 80' },
  { id: 'n7', text: 'Reads it aloud while cooking', group: 'time', who: 'Lucía, 44' },
  { id: 'n8', text: '“If it breaks I ring Beth”', group: 'help', who: 'Dot, 80' },
  { id: 'n9', text: 'Shows the doctor paper, not the app', group: 'trust', who: 'Marek, 38' },
]

export const work = [
  { id: 'w1', eyebrow: 'Tern Health', title: 'The pill reminder nobody opened', text: 'Eleven kitchens in nine days. People weren’t forgetting their pills; they were standing at the sink with wet hands. Tern built a button for the kettle shelf instead.', points: ['Missed doses fell by a third in the trial', 'The app got smaller, not bigger'], image: photo('1573497620053-ea5300f94f21', 1000, 750), alt: 'Two women talking across a small white table' },
  { id: 'w2', eyebrow: 'Marsh & Dale Buses', title: 'Why the night bus ran empty', text: 'We rode the last service for two weeks with the people who should have been on it. The timetable was fine. The walk from the stop was dark.', points: ['Three stops moved, forty lamps added', 'Twice as many passengers by spring'], image: photo('1558247975-9322a2a81bf1', 1000, 750), alt: 'A woman walking past a bus at night' },
  { id: 'w3', eyebrow: 'Copperline Bank', title: 'What “joint account” means at home', text: 'Thirty couples, one question each: who pays for the shopping? The answers became the way the bank now splits a bill.', points: ['Four account types became one', 'Half as many calls to support'], image: photo('1590650046871-92c887180603', 1000, 750), alt: 'Four people talking around a café table' },
]

export const numbers = [
  { id: 's1', value: 1240, label: 'Interviews, in person', suffix: '' },
  { id: 's2', value: 31, label: 'Countries visited' },
  { id: 's3', value: 87, label: 'Clients who came back', suffix: '%' },
  { id: 's4', value: 6, label: 'Days to first findings' },
]

export const team = [
  { id: 'm1', name: 'Imogen Hale', role: 'Founder, lead researcher', bio: 'Former ethnographer. Has interviewed farmers, surgeons and one very patient lighthouse keeper.', avatar: face('1580489944761-15a19d654956') },
  { id: 'm2', name: 'Tariq Nasser', role: 'Research', bio: 'Runs the diary studies. Reads every entry, even the ones about lunch.', avatar: face('1500648767791-00dcc994a43e') },
  { id: 'm3', name: 'Lena Sørensen', role: 'Synthesis', bio: 'Turns four hundred sticky notes into one page people actually read.', avatar: face('1614204424926-196a80bf0be8') },
  { id: 'm4', name: 'Kwame Asante', role: 'Field operations', bio: 'Gets the team, the recorders and the consent forms where they need to be.', avatar: face('1629425733761-caae3b5f2e50') },
]

export const clients = ['Tern Health', 'Copperline Bank', 'Marsh & Dale', 'Oakwell Homes', 'Lingua', 'Halden Trust', 'Bramble Foods', 'Northlight']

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
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "4px",
  "--ui-font-sans": "\"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.128 155), oklch(0.8 0.128 155)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 155), oklch(0.2 0.05 155)); --ui-ring: light-dark(oklch(0.52 0.128 155 / 0.24), oklch(0.8 0.128 155 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.128 155 / 0.7), oklch(0.8 0.128 155 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 4px; --ui-font-sans: \"Newsreader\", \"Iowan Old Style\", \"Palatino Linotype\", Charter, Georgia, serif"
