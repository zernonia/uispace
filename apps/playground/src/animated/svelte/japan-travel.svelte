<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Travel journeys: Kumo, small-group journeys through Japan: a serif page that opens on a torii gate at dusk, days told in alternating rows, departures with seats left, reviews, a contact half with a map and cherry blossom falling behind the footer.
  import Navbar from '@registry/svelte/navbar.svelte'
  import HeroCentered from '@registry/svelte/hero-centered.svelte'
  import FeaturesAlternating from '@registry/svelte/features-alternating.svelte'
  import EventsList from '@registry/svelte/events-list.svelte'
  import ReviewsSummary from '@registry/svelte/reviews-summary.svelte'
  import ContactSplit from '@registry/svelte/contact-split.svelte'
  import FooterNewsletter from '@registry/svelte/footer-newsletter.svelte'
  import ToriiDusk from '@registry-pro/svelte/torii-dusk.svelte'
  import Sakura from '@registry/svelte/sakura.svelte'
  import { days, departures, footer, nav, reviews, ways, themeStyle } from '../template-content/japan-travel'
</script>

<div data-slot="template-page">
  <main data-template="japan-travel" data-us="" data-us-scheme="light" style={themeStyle}>
    <div data-slot="template-section"><Navbar brand={'Kumo'} links={nav} value={'journeys'} cta={'Plan a journey'} /></div>
    <div data-slot="template-section" data-backdrop="torii-dusk">
      <ToriiDusk speed={0.6} />
      <HeroCentered title={'Japan, slowly, with people who live there'} badge={'Spring 2027 departures open'} subtitle={'Ten travellers, two guides, no coaches. Temples at dawn, the old post road on foot and nights in family-run ryokan.'} primary={'See journeys'} secondary={'Read the journal'} />
    </div>
    <div data-slot="template-section"><FeaturesAlternating items={days} heading={'A few of the days'} /></div>
    <div data-slot="template-section"><EventsList heading={'Departures'} events={departures} subheading={'Small groups, so seats go. Private trips any time.'} /></div>
    <div data-slot="template-section"><ReviewsSummary reviews={reviews} heading={'From our travellers'} /></div>
    <div data-slot="template-section"><ContactSplit heading={'Plan with a guide'} ways={ways} subheading={'Tell us when and what you love. A guide in Kyoto writes back within a day.'} topics={['A journey', 'Private trip', 'Press', 'Other']} city={'Kyoto'} /></div>
    <div data-slot="template-section" data-backdrop="sakura">
      <Sakura />
      <FooterNewsletter brand={'Kumo'} columns={footer} tagline={'Japan, slowly.'} note={'Kyoto and London'} />
    </div>
  </main>
</div>
