<script lang="ts">
  // SaaS landing page: A complete product landing page: announcement, hero with a rotating word, logos, features as tabs, stats, testimonials, pricing, FAQ and a closing CTA.
  import BannerAnnouncement from './components/uiverse/banner-announcement.svelte'
  import Navbar from './components/uiverse/navbar.svelte'
  import HeroRotating from './components/uiverse/hero-rotating.svelte'
  import LogosMarquee from './components/uiverse/logos-marquee.svelte'
  import FeaturesTabs from './components/uiverse/features-tabs.svelte'
  import StatsCards from './components/uiverse/stats-cards.svelte'
  import TestimonialsCarousel from './components/uiverse/testimonials-carousel.svelte'
  import PricingToggle from './components/uiverse/pricing-toggle.svelte'
  import FaqSplit from './components/uiverse/faq-split.svelte'
  import CtaBanner from './components/uiverse/cta-banner.svelte'
  import FooterColumns from './components/uiverse/footer-columns.svelte'
  import { faqs, featureTabs, footerColumns, heroWords, logoNames, navLinks, plans, statCards, testimonials } from './content'
</script>

<main>
  <BannerAnnouncement tag={'New'} text={'Twenty new blocks just landed, from pricing sliders to cookie notices.'} link={'See what’s new'} />
  <Navbar brand={'Acme'} links={navLinks} value={'product'} cta={'Get started'} />
  <HeroRotating title={'Build interfaces that'} words={heroWords} subtitle={'Components with real springs and gestures, for React, Vue, Svelte, Solid, Angular and the web.'} secondary={'Read the docs'} />
  <LogosMarquee heading={'Trusted by teams shipping every day'} logos={logoNames} />
  <FeaturesTabs title={'One library, every surface'} subtitle={'Pick a tab or let it play.'} items={featureTabs} />
  <StatsCards items={statCards} />
  <TestimonialsCarousel heading={'Loved by people who ship'} items={testimonials} />
  <PricingToggle title={'Simple pricing'} subtitle={'Start free. Upgrade when your team grows.'} plans={plans} />
  <FaqSplit title={'Questions, answered'} subtitle={'Can’t find what you need? Write to us and a person will reply.'} items={faqs} />
  <CtaBanner title={'Ship motion you’re proud of'} subtitle={'Start with the open components today. Upgrade to Pro when you want the WebGL scenes.'} primary={'Start building'} secondary={'Talk to us'} />
  <FooterColumns brand={'Acme'} tagline={'Interfaces that move the way people expect.'} columns={footerColumns} legal={'© 2026 Acme Inc. All rights reserved.'} />
</main>
