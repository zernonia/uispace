<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Night market: Lantern Row, a monthly night market by the canal: lanterns rising behind the hero, a countdown to the next night, dates, what is on, the traders and fireflies over the footer.
  import Navbar from '@registry/svelte/navbar.svelte'
  import HeroCentered from '@registry/svelte/hero-centered.svelte'
  import CtaCountdown from '@registry/svelte/cta-countdown.svelte'
  import EventsList from '@registry/svelte/events-list.svelte'
  import FeaturesGrid from '@registry/svelte/features-grid.svelte'
  import TeamMembers from '@registry/svelte/team-members.svelte'
  import FaqSplit from '@registry/svelte/faq-split.svelte'
  import FooterNewsletter from '@registry/svelte/footer-newsletter.svelte'
  import Lanterns from '@registry/svelte/lanterns.svelte'
  import Fireflies from '@registry/svelte/fireflies.svelte'
  import { faqs, footer, nav, nights, stalls, traders, themeStyle } from '../template-content/night-market'
</script>

<div data-slot="template-page">
  <main data-template="night-market" data-us-scheme="dark" style={themeStyle}>
    <div data-slot="template-section"><Navbar brand={'Lantern Row'} links={nav} value={'nights'} cta={'Next night'} /></div>
    <div data-slot="template-section" data-backdrop="lanterns">
      <Lanterns speed={0.6} />
      <HeroCentered badge={'Free entry · first Saturday of every month'} title={'Two thousand lanterns and forty kitchens'} subtitle={'Dumplings, live brass and lanterns along the canal, from five till eleven. Bring friends, bring the dog, bring cash for the churro van.'} primary={'Plan your night'} secondary={'Trade with us'} />
    </div>
    <div data-slot="template-section"><CtaCountdown title={'The lanterns go up in'} subtitle={'Lunar New Year night, Canal Yard.'} until={Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4} button={'Add to calendar'} /></div>
    <div data-slot="template-section"><EventsList heading={'Coming nights'} subheading={'Plus workshops to make your own lantern.'} events={nights} /></div>
    <div data-slot="template-section"><FeaturesGrid title={'What is on'} subtitle={'Every night, rain or shine.'} items={stalls} /></div>
    <div data-slot="template-section"><TeamMembers heading={'Meet the traders'} subheading={'Tap a card to see their stall.'} people={traders} /></div>
    <div data-slot="template-section"><FaqSplit title={'Before you come'} subtitle={'Anything else: hello@lanternrow.co'} items={faqs} /></div>
    <div data-slot="template-section" data-backdrop="fireflies">
      <Fireflies />
      <FooterNewsletter brand={'Lantern Row'} tagline={'A night market by the canal.'} columns={footer} note={'Manchester'} heading={'Know the next night first'} text={'Dates, new traders and the brass band’s set times. One email a month.'} placeholder={'you@example.com'} />
    </div>
  </main>
</div>
