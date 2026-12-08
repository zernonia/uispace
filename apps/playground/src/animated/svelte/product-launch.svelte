<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Product launch: Halo 2.0, a calendar app’s launch: warm and rounded, with a countdown, screens of the new app sliding in, the details in alternating rows, voices from the beta and searchable FAQs.
  import BannerAnnouncement from '@registry/svelte/banner-announcement.svelte'
  import Navbar from '@registry/svelte/navbar.svelte'
  import HeroCentered from '@registry/svelte/hero-centered.svelte'
  import CtaCountdown from '@registry/svelte/cta-countdown.svelte'
  import FeaturesShowcase from '@registry/svelte/features-showcase.svelte'
  import FeaturesAlternating from '@registry/svelte/features-alternating.svelte'
  import TestimonialsMarquee from '@registry/svelte/testimonials-marquee.svelte'
  import FaqSearch from '@registry/svelte/faq-search.svelte'
  import FooterColumns from '@registry/svelte/footer-columns.svelte'
  import { details, faqs, footer, nav, screens, testimonials, themeStyle } from '../template-content/product-launch'
</script>

<div data-slot="template-page">
  <main data-template="product-launch" data-uv-scheme="light" style={themeStyle}>
    <div data-slot="template-section"><BannerAnnouncement tag={'Beta'} text={'12,000 people have tried Halo 2.0 early. Join the last beta cohort this week.'} link={'Join the beta'} /></div>
    <div data-slot="template-section"><Navbar brand={'Halo'} links={nav} value={'whats-new'} cta={'Get notified'} /></div>
    <div data-slot="template-section"><HeroCentered badge={'Halo 2.0 · rebuilt from scratch'} title={'A calendar that protects your time'} subtitle={'Halo 2.0 moves meetings around your focus, finds times across time zones and hands you a three-line brief every morning.'} primary={'Get notified at launch'} secondary={'Watch the film'} /></div>
    <div data-slot="template-section"><CtaCountdown title={'Halo 2.0 is almost here'} subtitle={'Free for everyone on Halo 1. We’ll email you the minute it’s live, and never again unless you ask.'} until={Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4} /></div>
    <div data-slot="template-section"><FeaturesShowcase eyebrow={'What’s new'} title={'Three things your calendar never did'} subtitle={'Pick one, or let it play.'} items={screens} interval={5000} /></div>
    <div data-slot="template-section"><FeaturesAlternating heading={'And it gets out of the way'} items={details} /></div>
    <div data-slot="template-section"><TestimonialsMarquee title={'From the beta'} items={testimonials} /></div>
    <div data-slot="template-section"><FaqSearch title={'Questions about 2.0'} subtitle={'Search, or ask us on launch day.'} items={faqs} /></div>
    <div data-slot="template-section"><FooterColumns brand={'Halo'} tagline={'The calendar that protects your time.'} columns={footer} legal={'© 2026 Halo Calendar Co.'} /></div>
  </main>
</div>
