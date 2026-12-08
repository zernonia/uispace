// Full pages built from blocks. Each template lists its blocks top to bottom; the generator
// (scripts/generate-templates.mjs) writes a live demo in every framework and the page source
// people copy: one page file plus a content file with the sample copy.
export default [
  {
    slug: 'saas-landing',
    title: 'SaaS landing page',
    description: 'A complete product landing page: announcement, hero with a rotating word, logos, features as tabs, stats, testimonials, pricing, FAQ and a closing CTA.',
    blocks: ['banner-announcement', 'navbar', 'hero-rotating', 'logos-marquee', 'features-tabs', 'stats-cards', 'testimonials-carousel', 'pricing-toggle', 'faq-split', 'cta-banner', 'footer-columns'],
  },
  {
    slug: 'developer-tool',
    title: 'Developer tool',
    description: 'For a CLI, SDK or API: a terminal hero, how it works in three steps, a bento of features, integrations, usage pricing, a wall of reviews and an email CTA.',
    blocks: ['navbar', 'hero-terminal', 'features-steps', 'features-bento', 'integrations-grid', 'pricing-slider', 'testimonials-grid', 'cta-email', 'footer-columns'],
  },
  {
    slug: 'product-launch',
    title: 'Product launch',
    description: 'A launch page that counts down: announcement bar, centred hero, countdown, features in alternating rows, a testimonial marquee and searchable FAQs.',
    blocks: ['banner-announcement', 'navbar', 'hero-centered', 'cta-countdown', 'features-alternating', 'testimonials-marquee', 'faq-search', 'footer-columns'],
  },
  {
    slug: 'company',
    title: 'Company and team',
    description: 'An about page: split hero, numbers that count up, the team, customer logos, a contact form and the footer.',
    blocks: ['navbar', 'hero-split', 'stats-counters', 'team-grid', 'logos-cycle', 'contact-form', 'footer-columns'],
  },
  {
    slug: 'blog-and-changelog',
    title: 'Blog and changelog',
    description: 'A content hub: the blog with category filters, a changelog that fills as you scroll, a newsletter sign-up and the footer.',
    blocks: ['navbar', 'blog-grid', 'changelog-timeline', 'cta-email', 'footer-columns'],
  },
  {
    slug: 'auth-pages',
    title: 'Sign-in, sign-up and 404',
    description: 'The pages every app needs: a sign-in card, sign-up in three steps, a 404 that leans toward the pointer and a cookie notice.',
    blocks: ['login-card', 'signup-steps', 'not-found', 'cookie-consent'],
  },
]
