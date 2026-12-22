// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Swell: a surf school on the Atlantic coast. Replace the lessons, the coaches and the prices.
import type { EventItem } from '@uispace/core/blocks/events-list'
import type { BookingChoice, BookingDay } from '@uispace/core/blocks/hero-booking'
import type { FooterColumn } from '@uispace/core/blocks/footer-newsletter'

export const nav = [{ id: 'lessons', label: 'Lessons' }, { id: 'camps', label: 'Camps' }, { id: 'forecast', label: 'Forecast' }]

const photo = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`
const face = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=240&h=240&q=75&crop=faces`

export const hero = photo('1613450861177-c281f178b920', 2000, 1200)
export const levels: BookingChoice[] = [
  { id: 'first', label: 'First time', text: '2 hours, 6 people', price: 45 },
  { id: 'improver', label: 'Improver', text: '2 hours, with video', price: 60 },
  { id: 'family', label: 'Family', text: 'You and a child of 7 or more', price: 80 },
]
export const mornings: BookingDay[] = [
  { id: 'sat', label: 'Sat 16', detail: '0.8 m, clean', left: 3 },
  { id: 'sun', label: 'Sun 17', detail: '0.7 m, clean', left: 1 },
  { id: 'wed', label: 'Wed 20', detail: '1.0 m, light wind', left: 6 },
  { id: 'sat2', label: 'Sat 23', detail: '0.6 m, clean', left: 0 },
]

export const morning = [
  { id: 'h1', eyebrow: '9:00', title: 'Dry sand first', text: 'Twenty minutes with your coach on the beach: how to paddle, where to put your feet and which waves to leave alone.', points: ['Six people to a coach, never more', 'Wetsuits warmed before you put them on'], image: photo('1730799305374-03769d19590e', 1000, 750), alt: 'A coach and a student talking beside a soft board on the beach' },
  { id: 'h2', eyebrow: '9:30', title: 'Somebody holds the board', text: 'You start waist-deep. Your coach picks the wave, turns you round and pushes at the right second.', points: ['Big soft boards that forgive you', 'A lifeguard on the sand the whole time'], image: photo('1730761970652-2e45c1ab3fdf', 1000, 750), alt: 'A coach helping a student push a blue soft board over a wave' },
  { id: 'h3', eyebrow: '10:40', title: 'And then you’re standing', text: 'Most people get there within the two hours. If you don’t, the next lesson is free.', points: ['Photos of your best wave the same day', 'Hot chocolate at the van'], image: photo('1636014553186-ec01e9e634fd', 1000, 750), alt: 'A smiling woman standing on a blue board on a small wave' },
]

export const camps: EventItem[] = [
  { id: 'l2', title: 'Weekend camp: four sessions and a video review', date: '2027-01-23', time: '8:30', place: 'Ericeira', seats: 5, hue: 200 },
  { id: 'l3', title: 'Women’s week, five days', date: '2027-02-08', time: '9:00', place: 'Ericeira', seats: 2, hue: 200 },
  { id: 'l4', title: 'Family half-term, three mornings', date: '2027-02-15', time: '10:00', place: 'Foz do Lizandro', seats: 8, hue: 200 },
]

export const coaches = [
  { id: 'c1', name: 'Rita Matos', role: 'Head coach', bio: 'Surfed for Portugal for six years; has taught 4,000 people to stand up.', avatar: face('1580489944761-15a19d654956') },
  { id: 'c2', name: 'Tomás Ferreira', role: 'Coach, lifeguard', bio: 'Knows every sandbank between here and Peniche by heart.', avatar: face('1500648767791-00dcc994a43e') },
  { id: 'c3', name: 'Jo Bennett', role: 'Coach, video analysis', bio: 'Films your waves from the beach and fixes your pop-up over coffee.', avatar: face('1614204424926-196a80bf0be8') },
  { id: 'c4', name: 'Leo Kaas', role: 'Camps and kids', bio: 'Patient enough to teach nine-year-olds and their nervous parents.', avatar: face('1629425733761-caae3b5f2e50') },
]

export const reviews = [
  { id: 'r1', quote: 'Stood up on my third wave. Grinned for the rest of the week.', name: 'Amy C.', role: 'First lesson', rating: 5 },
  { id: 'r2', quote: 'The video sessions fixed a habit I had for ten years.', name: 'Marco D.', role: 'Improver camp', rating: 5 },
  { id: 'r3', quote: 'Small groups, warm wetsuits and coaches who actually watch you.', name: 'Sara N.', role: 'Women’s week', rating: 5 },
  { id: 'r4', quote: 'My kids ask about Leo every single day.', name: 'Pieter V.', role: 'Family lessons', rating: 5 },
  { id: 'r5', quote: 'Booked a lesson, stayed a fortnight.', name: 'Hugo L.', role: 'Weekend camp', rating: 5 },
  { id: 'r6', quote: 'They moved us a day because the wind was wrong. It was the right call.', name: 'Ines R.', role: 'First lesson', rating: 5 },
]

export const faqs = [
  { id: 'q1', question: 'I’m not a strong swimmer. Is that a problem?', answer: 'Not for a first lesson: you’re never deeper than your waist. You do need to be able to swim 50 metres.' },
  { id: 'q2', question: 'Isn’t the water freezing in January?', answer: 'It’s about 15 °C. You get a 4/3 mm winter wetsuit, boots and gloves, and most people come out warm.' },
  { id: 'q3', question: 'What if the waves are bad?', answer: 'We check at seven every morning. If it isn’t right for beginners we message you by half past, and you pick another day or get your money back.' },
  { id: 'q4', question: 'Am I too old, too young, too unfit?', answer: 'Our youngest surfer is seven and our oldest is seventy-four. If you can get up off the floor, you can learn.' },
  { id: 'q5', question: 'Can I change my booking?', answer: 'Free until six the evening before. After that we’ll still try to swap you with someone.' },
]

export const footer: FooterColumn[] = [
  { id: 'surf', title: 'Surf', links: ['Lessons', 'Camps', 'Kids', 'Members'] },
  { id: 'plan', title: 'Plan', links: ['Forecast', 'Where to stay', 'Getting here', 'FAQ'] },
  { id: 'us', title: 'Swell', links: ['Coaches', 'Ocean safety', 'Contact', 'Jobs'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.153 200), oklch(0.8 0.153 200))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 200), oklch(0.2 0.05 200))",
  "--ui-ring": "light-dark(oklch(0.52 0.153 200 / 0.24), oklch(0.8 0.153 200 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.153 200 / 0.7), oklch(0.8 0.153 200 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "20px",
  "--ui-font-sans": "ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.153 200), oklch(0.8 0.153 200)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 200), oklch(0.2 0.05 200)); --ui-ring: light-dark(oklch(0.52 0.153 200 / 0.24), oklch(0.8 0.153 200 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.153 200 / 0.7), oklch(0.8 0.153 200 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 20px; --ui-font-sans: ui-rounded, \"SF Pro Rounded\", \"Nunito\", ui-sans-serif, system-ui, sans-serif"
