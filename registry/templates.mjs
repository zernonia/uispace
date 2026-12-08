// Full pages built from blocks, each with its own art direction: a fictional brand with its own
// accent, scheme, type and copy, so a page reads like a product rather than a block catalogue.
//
//   brand    the look, set on the page's <main>: scheme ('light' | 'dark'), accent hue and
//            strength, radius, font ('sans' | 'system' | 'serif' | 'rounded' | 'mono'),
//            look ('guides' draws hairline layout guides with + marks between sections)
//            and layout ('page' stacks the sections; 'app' puts the first one in a sidebar)
//   content  registry/template-content/<slug>.ts: the page's data, copied beside the page
//   sections [block, props]: props override the block's demo props (JS expressions that can
//            use the content's exports); null drops a prop
//
// scripts/generate-templates.mjs writes the live demo in every framework and the page people
// copy: one page file plus the content file.
export default [
  {
    slug: 'saas-landing',
    title: 'SaaS landing page',
    description: 'Tally, invoicing for small studios: a hero with the real app in it, features whose screens slide in, a bento of live product moments, reviews, pricing and FAQ, framed by hairline layout guides.',
    brand: { name: 'Tally', scheme: 'light', hue: 162, chroma: 0.9, radius: 12, font: 'sans', look: 'guides' },
    sections: [
      ['banner-announcement', { tag: "'New'", text: "'Bank matching now handles split payments.'", link: "'Read how'" }],
      ['navbar', { brand: "'Tally'", links: 'nav', value: "'product'", cta: "'Start free'" }],
      ['hero-product', { badge: "'Invoices now chase themselves'", title: "'Get paid before the coffee gets cold'", highlight: "'coffee gets cold'", subtitle: "'Tally sends the invoice, nudges the client on day three and matches the payment when it lands, so the studio can get back to the work.'", primary: "'Start a free month'", secondary: "'See it in 90 seconds'", note: "'No card needed. Leave by deleting your account.'", app: 'app' }],
      ['logos-marquee', { heading: "'2,400 studios send their invoices with Tally'", logos: 'studios' }],
      ['features-showcase', { eyebrow: "'Inside Tally'", title: "'Everything between “sent” and “paid”'", subtitle: "'Four screens you will actually use. The rest of the app stays out of your way.'", items: 'showcase' }],
      ['bento-product', { eyebrow: "'Why studios switch'", title: "'Less admin. Same clients, fewer awkward emails.'", cards: 'bento' }],
      ['testimonials-grid', { title: "'Studios that stopped chasing'", subtitle: "'From one-person illustration studios to twelve-seat agencies.'", items: 'reviews' }],
      ['pricing-toggle', { title: "'Priced like a tool, not a tax'", subtitle: "'Free for your first five invoices a month. No fees on bank transfers, ever.'", plans: 'plans' }],
      ['faq-split', { title: "'Before you switch'", subtitle: "'Still unsure? Email hello@tally.studio and a person who builds Tally will answer.'", items: 'faqs' }],
      ['cta-banner', { title: "'Send your next invoice from Tally'", subtitle: "'Import your clients in two minutes. Your first month on Studio is on us.'", primary: "'Start a free month'", secondary: "'Book a walkthrough'" }],
      ['footer-columns', { brand: "'Tally'", tagline: "'Invoicing for studios who would rather be making things.'", columns: 'footer', legal: "'© 2026 Tally Labs Ltd. Made in Bristol.'" }],
    ],
  },
  {
    slug: 'developer-tool',
    title: 'Developer tool',
    description: 'Kiln, preview deployments for every pull request: a dark, lime-accented page with a terminal hero, three steps, a bento of build stats and a live CLI, integrations and usage pricing.',
    brand: { name: 'Kiln', scheme: 'dark', hue: 128, chroma: 1.05, radius: 8, font: 'system', look: 'guides' },
    sections: [
      ['navbar', { brand: "'kiln'", links: 'nav', value: "'docs'", cta: "'Deploy a preview'" }],
      ['hero-terminal', { badge: "'v2 · database branching is here'", title: "'A preview for every pull request, in 400ms'", subtitle: "'Kiln boots your branch with its own URL, its own database and real seed data, then tears it down when you merge.'", command: "'npx kiln init'", primary: "'Read the quickstart'" }],
      ['logos-marquee', { heading: "'Shipping previews at'", logos: 'teams' }],
      ['features-steps', { title: "'Three commands. Then you forget it exists.'", subtitle: "'No YAML, no dashboards to babysit.'", items: 'steps' }],
      ['bento-product', { eyebrow: "'Under the hood'", title: "'Fast because it remembers'", subtitle: "'Every build warms the cache for the next one.'", cards: 'bento' }],
      ['integrations-grid', { title: "'Plugs into the stack you have'", subtitle: "'Git hosts, databases, issue trackers and the tools that test it all.'", items: 'integrations' }],
      ['pricing-slider', { title: "'Pay for build minutes, nothing else'", subtitle: "'Previews, seats and database branches are unlimited on every plan.'", unit: "'build minutes a month'", stops: 'minutes', index: '2', features: 'included' }],
      ['testimonials-marquee', { title: "'Reviewers click links now'", items: 'testimonials' }],
      ['cta-email', { title: "'Get the changelog, monthly'", subtitle: "'What shipped, what broke and what we learned. No marketing.'", placeholder: "'you@company.dev'", button: "'Subscribe'" }],
      ['footer-columns', { brand: "'kiln'", tagline: "'Preview deployments for every pull request.'", columns: 'footer', legal: "'© 2026 Kiln Systems, Inc.'" }],
    ],
  },
  {
    slug: 'product-launch',
    title: 'Product launch',
    description: 'Halo 2.0, a calendar app’s launch: warm and rounded, with a countdown, screens of the new app sliding in, the details in alternating rows, voices from the beta and searchable FAQs.',
    brand: { name: 'Halo', scheme: 'light', hue: 42, chroma: 1, radius: 18, font: 'rounded' },
    sections: [
      ['banner-announcement', { tag: "'Beta'", text: "'12,000 people have tried Halo 2.0 early. Join the last beta cohort this week.'", link: "'Join the beta'" }],
      ['navbar', { brand: "'Halo'", links: 'nav', value: "'whats-new'", cta: "'Get notified'" }],
      ['hero-centered', { badge: "'Halo 2.0 · rebuilt from scratch'", title: "'A calendar that protects your time'", subtitle: "'Halo 2.0 moves meetings around your focus, finds times across time zones and hands you a three-line brief every morning.'", primary: "'Get notified at launch'", secondary: "'Watch the film'" }],
      ['cta-countdown', { title: "'Halo 2.0 is almost here'", subtitle: "'Free for everyone on Halo 1. We’ll email you the minute it’s live, and never again unless you ask.'" }],
      ['features-showcase', { eyebrow: "'What’s new'", title: "'Three things your calendar never did'", subtitle: "'Pick one, or let it play.'", items: 'screens', interval: '5000' }],
      ['features-alternating', { heading: "'And it gets out of the way'", items: 'details' }],
      ['testimonials-marquee', { title: "'From the beta'", items: 'testimonials' }],
      ['faq-search', { title: "'Questions about 2.0'", subtitle: "'Search, or ask us on launch day.'", items: 'faqs' }],
      ['footer-columns', { brand: "'Halo'", tagline: "'The calendar that protects your time.'", columns: 'footer', legal: "'© 2026 Halo Calendar Co.'" }],
    ],
  },
  {
    slug: 'company',
    title: 'Company and team',
    description: 'Fieldnote, a small research studio: an editorial about page in serif type and forest green, with the numbers that count up, the four people, the clients and a way to write to them.',
    brand: { name: 'Fieldnote', scheme: 'light', hue: 155, chroma: 0.75, radius: 4, font: 'serif' },
    sections: [
      ['navbar', { brand: "'Fieldnote'", links: 'nav', value: "'about'", cta: "'Start a project'" }],
      ['hero-centered', { badge: "'Taking two projects for spring'", title: "'We go and ask the people you are building for'", subtitle: "'Fieldnote is a four-person research studio. We sit with your users, in their kitchens and clinics and depots, and come back with what to build next.'", primary: "'Start a project'", secondary: "'Read our method'" }],
      ['stats-counters', { heading: "'Twelve years of fieldwork'", subtitle: "'Small numbers on purpose: we take six projects a year.'", items: 'numbers' }],
      ['team-grid', { title: "'The whole studio'", subtitle: "'No juniors on your project and nobody you won’t meet.'", members: 'team' }],
      ['logos-cycle', { heading: "'Recent fieldwork for'", logos: 'clients' }],
      ['contact-form', { title: "'Tell us what you’re trying to learn'", subtitle: "'A paragraph is plenty. Imogen reads every message herself.'", details: 'contact' }],
      ['footer-columns', { brand: "'Fieldnote'", tagline: "'Research studio, London and anywhere with a train station.'", columns: 'footer', legal: "'© 2026 Fieldnote Research Ltd.'" }],
    ],
  },
  {
    slug: 'blog-and-changelog',
    title: 'Blog and changelog',
    description: 'Sidequest, a level editor for indie games: a dark violet content hub with the blog and its category filters, a changelog that fills as you scroll and a newsletter sign-up.',
    brand: { name: 'Sidequest', scheme: 'dark', hue: 298, chroma: 1, radius: 10, font: 'system', look: 'guides' },
    sections: [
      ['navbar', { brand: "'Sidequest'", links: 'nav', value: "'blog'", cta: "'Open the editor'" }],
      ['blog-grid', { title: "'Notes from the editor'", subtitle: "'How we build Sidequest, and what our community builds with it.'", posts: 'posts' }],
      ['changelog-timeline', { title: "'Changelog'", subtitle: "'Every release since the rewrite. Subscribe below to get them by email.'", items: 'releases' }],
      ['cta-email', { title: "'One email per release'", subtitle: "'Patch notes and the best levels of the month. Nothing else.'", placeholder: "'player@one.com'", button: "'Subscribe'" }],
      ['footer-columns', { brand: "'Sidequest'", tagline: "'A level editor for people who finish games.'", columns: 'footer', legal: "'© 2026 Sidequest Games AB'" }],
    ],
  },
  {
    slug: 'auth-pages',
    title: 'Sign-in, sign-up and 404',
    description: 'Tally’s account pages: a sign-in card, sign-up in three steps, a 404 that leans toward the pointer and a cookie notice, all in the brand’s green.',
    brand: { name: 'Tally', scheme: 'light', hue: 162, chroma: 0.9, radius: 12, font: 'sans' },
    sections: [
      ['login-card', { heading: "'Welcome back to Tally'", subtitle: "'Your clients are waiting to pay you.'", providers: 'providers' }],
      ['signup-steps', { title: "'Start your free month'", roles: 'roles', plans: 'plans' }],
      ['not-found', { title: "'This invoice wandered off'", subtitle: "'The link may be old, or it was deleted. These usually help.'", links: 'lost' }],
      ['cookie-consent', { title: "'Two kinds of cookie'", text: "'One keeps you signed in. The other tells us which screens confuse people. You choose.'", kinds: 'cookies' }],
    ],
  },
  {
    slug: 'analytics-dashboard',
    title: 'Analytics dashboard',
    description: 'Northstar, product analytics: a dark app shell with a sidebar, a row of KPIs that count up, a revenue panel whose range morphs both charts and a traffic panel with ranked lists.',
    brand: { name: 'Northstar', scheme: 'dark', hue: 250, chroma: 0.95, radius: 10, font: 'sans', layout: 'app' },
    sections: [
      ['sidebar', { groups: 'menu', value: "'overview'" }],
      ['dashboard-kpis', { heading: "'Good morning, Ada. Here’s the last 30 days.'", items: 'kpis' }],
      ['dashboard-revenue', { heading: "'Revenue'", series: 'streams', ranges: 'ranges', range: "'30d'" }],
      ['dashboard-traffic', { heading: "'Visitors'", subtitle: "'last 7 days'", series: 'devices', days: 'days', lists: 'lists' }],
    ],
  },
]
