// Generated from registry/templates.mjs and registry/template-content: edit those, then run `pnpm generate`.
// Fractal School: online courses in creative coding. Replace the courses, the resources and the prices.
import type { Resource } from '@uispace/core/blocks/resource-library'
import type { FooterColumn } from '@uispace/core/blocks/footer-newsletter'
// Photos are from Unsplash (images.unsplash.com); swap in your own.
const photo = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`

export const nav = [{ id: 'courses', label: 'Courses' }, { id: 'library', label: 'Library' }, { id: 'gallery', label: 'Gallery' }]

export const words = ['shaders', 'fractals', 'generative art', 'particles', 'sound']

export const courses = [
  { id: 'shaders', icon: '🌈', title: 'The Book of Pixels', text: 'Fragment shaders from your first gradient to raymarched worlds, in six weeks.', points: ['24 lessons', 'Live crits on Fridays', 'Works in any browser'] },
  { id: 'fractals', icon: '🌀', title: 'Infinite Detail', text: 'Mandelbrot, Julia and their cousins: the maths, then the art, then the zoom.', points: ['12 lessons', 'No maths degree needed', 'Print your best render'] },
  { id: 'gen', icon: '🌿', title: 'Grow a Drawing', text: 'Generative art with noise, rules and a little chaos, in p5.js and plain JavaScript.', points: ['18 lessons', 'Pen-plotter module', 'Weekly prompts'] },
]

export const library: Resource[] = [
  { id: 'l1', title: 'Signed distance functions, drawn', text: 'Every shape you need, with a picture of each.', kind: 'Guide', minutes: 12, image: photo('1786466698698-ea3279f1ae6b', 640, 400) },
  { id: 'l2', title: 'Noise, explained with sand', text: 'Perlin, simplex and value noise side by side.', kind: 'Video', minutes: 9, image: photo('1620421680010-0766ff230392', 640, 400) },
  { id: 'l3', title: 'The smoothstep cheat sheet', text: 'One function, thirty uses.', kind: 'Template', minutes: 3, image: photo('1620421681758-cd89f531661f', 640, 400) },
  { id: 'l4', title: 'Colour palettes from a cosine', text: 'Inigo Quilez’s trick, with sliders.', kind: 'Guide', minutes: 7, image: photo('1605700311233-cbef0730016a', 640, 400) },
  { id: 'l5', title: 'Live: zooming a Julia set to 10⁻¹²', text: 'Two hours of floats running out.', kind: 'Video', minutes: 118, image: photo('1725185358461-468a1d409063', 640, 400) },
  { id: 'l6', title: 'Starter repo for shader sketches', text: 'Vite, hot reload and a uniform panel.', kind: 'Template', minutes: 5, image: photo('1487338875411-8880f74114a2', 640, 400) },
]

export const voices = [
  { id: 't1', quote: 'I am a backend developer. I now make shaders on the train for fun.', name: 'Ravi K.', role: 'The Book of Pixels' },
  { id: 't2', quote: 'The Friday crits are kind, specific and very funny.', name: 'Sofia M.', role: 'Grow a Drawing' },
  { id: 't3', quote: 'Sold my first plotter print three weeks after finishing.', name: 'Ben T.', role: 'Grow a Drawing' },
  { id: 't4', quote: 'Finally understand complex numbers, through pictures.', name: 'Lea H.', role: 'Infinite Detail' },
]

export const plans = [
  { id: 'free', name: 'Library', monthly: 0, yearly: 0, blurb: 'Every guide and template.', features: ['Free guides', 'Starter repos', 'Community gallery'], cta: 'Start free' },
  { id: 'student', name: 'Student', monthly: 24, yearly: 216, blurb: 'Every course, at your pace.', features: ['All courses', 'Weekly prompts', 'Certificate', 'Discord'], cta: 'Enrol', featured: true },
  { id: 'cohort', name: 'Cohort', monthly: 59, yearly: 588, blurb: 'Six weeks, live, with crits.', features: ['Everything in Student', 'Live lessons', 'Friday crits', 'Mentor feedback'], cta: 'Join a cohort' },
]

export const faqs = [
  { id: 'q1', question: 'Do I need to be good at maths?', answer: 'No. Every idea starts as a picture and a slider; the maths comes after you have seen it work.' },
  { id: 'q2', question: 'What do I need to install?', answer: 'A browser. Every lesson runs in our editor, and you can export it to your own repo.' },
  { id: 'q3', question: 'Can I sell what I make?', answer: 'Yes, everything you make is yours.' },
  { id: 'q4', question: 'Are there student discounts?', answer: 'Half price with any student email, and free places in every cohort.' },
]

export const footer: FooterColumn[] = [
  { id: 'learn', title: 'Learn', links: ['Courses', 'Cohorts', 'Library', 'Prompts'] },
  { id: 'community', title: 'Community', links: ['Gallery', 'Discord', 'Crits', 'Showcase'] },
  { id: 'school', title: 'School', links: ['Teachers', 'Scholarships', 'For teams', 'Contact'] },
]


// The page's look: the brand's accent, radius and type, set on <main>.
export const theme: Record<string, string> = {
  "--ui-primary": "light-dark(oklch(0.52 0.187 295), oklch(0.8 0.187 295))",
  "--ui-primary-foreground": "light-dark(oklch(0.99 0.01 295), oklch(0.2 0.05 295))",
  "--ui-ring": "light-dark(oklch(0.52 0.187 295 / 0.24), oklch(0.8 0.187 295 / 0.3))",
  "--ui-ring-border": "light-dark(oklch(0.52 0.187 295 / 0.7), oklch(0.8 0.187 295 / 0.8))",
  "--us-chart-1": "var(--ui-primary)",
  "--us-focus": "var(--ui-primary)",
  "--ui-radius": "12px",
  "--ui-font-sans": "ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, monospace"
}
export const themeStyle = "--ui-primary: light-dark(oklch(0.52 0.187 295), oklch(0.8 0.187 295)); --ui-primary-foreground: light-dark(oklch(0.99 0.01 295), oklch(0.2 0.05 295)); --ui-ring: light-dark(oklch(0.52 0.187 295 / 0.24), oklch(0.8 0.187 295 / 0.3)); --ui-ring-border: light-dark(oklch(0.52 0.187 295 / 0.7), oklch(0.8 0.187 295 / 0.8)); --us-chart-1: var(--ui-primary); --us-focus: var(--ui-primary); --ui-radius: 12px; --ui-font-sans: ui-monospace, \"SF Mono\", \"JetBrains Mono\", Menlo, monospace"
