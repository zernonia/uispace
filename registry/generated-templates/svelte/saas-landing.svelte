<script lang="ts">
  // SaaS landing page: Tally, invoicing for small studios: a hero with the real app in it, features whose screens slide in, a bento of live product moments, reviews, pricing and FAQ, framed by hairline layout guides.
  import BannerAnnouncement from './components/uispace/banner-announcement.svelte'
  import Navbar from './components/uispace/navbar.svelte'
  import HeroProduct from './components/uispace/hero-product.svelte'
  import LogosMarquee from './components/uispace/logos-marquee.svelte'
  import FeaturesShowcase from './components/uispace/features-showcase.svelte'
  import BentoProduct from './components/uispace/bento-product.svelte'
  import TestimonialsGrid from './components/uispace/testimonials-grid.svelte'
  import PricingToggle from './components/uispace/pricing-toggle.svelte'
  import FaqSplit from './components/uispace/faq-split.svelte'
  import CtaBanner from './components/uispace/cta-banner.svelte'
  import FooterColumns from './components/uispace/footer-columns.svelte'
  import { app, bento, faqs, footer, nav, plans, reviews, showcase, studios, themeStyle } from './content'
</script>

<main data-template="saas-landing" data-us-scheme="light" data-template-look="guides" style={themeStyle}>
  <div data-slot="template-section"><BannerAnnouncement tag={'New'} text={'Bank matching now handles split payments.'} link={'Read how'} /></div>
  <div data-slot="template-section"><Navbar brand={'Tally'} links={nav} value={'product'} cta={'Start free'} /></div>
  <div data-slot="template-section"><HeroProduct badge={'Invoices now chase themselves'} title={'Get paid before the coffee gets cold'} highlight={'coffee gets cold'} subtitle={'Tally sends the invoice, nudges the client on day three and matches the payment when it lands, so the studio can get back to the work.'} primary={'Start a free month'} secondary={'See it in 90 seconds'} note={'No card needed. Leave by deleting your account.'} app={app} /></div>
  <div data-slot="template-section"><LogosMarquee heading={'2,400 studios send their invoices with Tally'} logos={studios} /></div>
  <div data-slot="template-section"><FeaturesShowcase eyebrow={'Inside Tally'} title={'Everything between “sent” and “paid”'} subtitle={'Four screens you will actually use. The rest of the app stays out of your way.'} items={showcase} /></div>
  <div data-slot="template-section"><BentoProduct eyebrow={'Why studios switch'} title={'Less admin. Same clients, fewer awkward emails.'} cards={bento} /></div>
  <div data-slot="template-section"><TestimonialsGrid title={'Studios that stopped chasing'} subtitle={'From one-person illustration studios to twelve-seat agencies.'} items={reviews} /></div>
  <div data-slot="template-section"><PricingToggle title={'Priced like a tool, not a tax'} subtitle={'Free for your first five invoices a month. No fees on bank transfers, ever.'} plans={plans} /></div>
  <div data-slot="template-section"><FaqSplit title={'Before you switch'} subtitle={'Still unsure? Email hello@tally.studio and a person who builds Tally will answer.'} items={faqs} /></div>
  <div data-slot="template-section"><CtaBanner title={'Send your next invoice from Tally'} subtitle={'Import your clients in two minutes. Your first month on Studio is on us.'} primary={'Start a free month'} secondary={'Book a walkthrough'} /></div>
  <div data-slot="template-section"><FooterColumns brand={'Tally'} tagline={'Invoicing for studios who would rather be making things.'} columns={footer} legal={'© 2026 Tally Labs Ltd. Made in Bristol.'} /></div>
</main>
