<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Boutique hotel: Beacon House, six rooms by a working lighthouse: the beam sweeping behind the hero, the rooms and the kitchen, stays to book, guest reviews, a contact half and waves drawn under the footer.
  import Navbar from '@registry/svelte/navbar.svelte'
  import HeroCentered from '@registry/svelte/hero-centered.svelte'
  import FeaturesAlternating from '@registry/svelte/features-alternating.svelte'
  import EventsList from '@registry/svelte/events-list.svelte'
  import ReviewsSummary from '@registry/svelte/reviews-summary.svelte'
  import ContactSplit from '@registry/svelte/contact-split.svelte'
  import FooterNewsletter from '@registry/svelte/footer-newsletter.svelte'
  import Lighthouse from '@registry-pro/svelte/lighthouse.svelte'
  import WaveLines from '@registry/svelte/wave-lines.svelte'
  import { footer, nav, reviews, rooms, stays, ways, themeStyle } from '../template-content/coastal-hotel'
</script>

<div data-slot="template-page">
  <main data-template="coastal-hotel" data-us-scheme="dark" style={themeStyle}>
    <div data-slot="template-section"><Navbar brand={'Beacon House'} links={nav} value={'rooms'} cta={'Book a stay'} /></div>
    <div data-slot="template-section" data-backdrop="lighthouse">
      <Lighthouse speed={0.5} />
      <HeroCentered badge={'Storm season, from £180 a night'} title={'Sleep where the keepers slept'} subtitle={'Six rooms in the old keepers’ cottages, a hundred metres from a working lighthouse at the end of Cornwall.'} primary={'Book a stay'} secondary={'See the rooms'} />
    </div>
    <div data-slot="template-section"><FeaturesAlternating heading={'Rooms and the long table'} items={rooms} /></div>
    <div data-slot="template-section"><EventsList heading={'Stays to book'} subheading={'Small, seasonal and slightly wild.'} events={stays} /></div>
    <div data-slot="template-section"><ReviewsSummary reviews={reviews} heading={'From the guest book'} /></div>
    <div data-slot="template-section"><ContactSplit heading={'Ask us anything'} subheading={'Dogs, dietary needs, the road in: we reply the same day.'} ways={ways} city={'Penwith'} topics={['A stay', 'Dinner', 'Exclusive hire', 'Something else']} /></div>
    <div data-slot="template-section" data-backdrop="wave-lines">
      <WaveLines />
      <FooterNewsletter brand={'Beacon House'} tagline={'Six rooms by the light.'} columns={footer} note={'Penwith Point, Cornwall'} heading={'Get the monthly drop'} text={'New components, blocks and the stories behind them. One email a month.'} />
    </div>
  </main>
</div>
