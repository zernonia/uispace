<script lang="ts">
  // Night market: Lantern Row, a monthly night market by the canal: lanterns rising behind the hero, a countdown to the next night, dates, what is on, the traders and fireflies over the footer.
  import Navbar from './components/uispace/navbar.svelte'
  import HeroCentered from './components/uispace/hero-centered.svelte'
  import CtaCountdown from './components/uispace/cta-countdown.svelte'
  import EventsList from './components/uispace/events-list.svelte'
  import FeaturesGrid from './components/uispace/features-grid.svelte'
  import TeamMembers from './components/uispace/team-members.svelte'
  import FaqSplit from './components/uispace/faq-split.svelte'
  import FooterNewsletter from './components/uispace/footer-newsletter.svelte'
  import Lanterns from './components/uispace/lanterns.svelte'
  import Fireflies from './components/uispace/fireflies.svelte'
  import { faqs, footer, nav, nights, stalls, traders, themeStyle } from './content'
</script>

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
