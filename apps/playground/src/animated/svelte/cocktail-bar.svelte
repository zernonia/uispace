<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Cocktail bar: Lava Lounge, a 1970s cocktail bar: lava lamps glowing behind the hero, drinks and the room, nights to book, reviews and a contact half under a buzzing neon sign.
  import Navbar from '@registry/svelte/navbar.svelte'
  import HeroCentered from '@registry/svelte/hero-centered.svelte'
  import FeaturesAlternating from '@registry/svelte/features-alternating.svelte'
  import EventsList from '@registry/svelte/events-list.svelte'
  import ReviewsSummary from '@registry/svelte/reviews-summary.svelte'
  import ContactSplit from '@registry/svelte/contact-split.svelte'
  import FooterColumns from '@registry/svelte/footer-columns.svelte'
  import LavaLamp from '@registry-pro/svelte/lava-lamp.svelte'
  import NeonSign from '@registry-pro/svelte/neon-sign.svelte'
  import { footer, menu, nav, nights, reviews, ways, themeStyle } from '../template-content/cocktail-bar'
</script>

<div data-slot="template-page">
  <main data-template="cocktail-bar" data-us="" data-us-scheme="dark" style={themeStyle}>
    <div data-slot="template-section"><Navbar brand={'Lava Lounge'} links={nav} value={'drinks'} cta={'Book a booth'} /></div>
    <div data-slot="template-section" data-backdrop="lava-lamp">
      <LavaLamp speed={0.6} />
      <HeroCentered title={'Pour one out for 1976'} badge={'Open Wednesday to Sunday from 5'} subtitle={'Seventies cocktails, fondue and sixty lava lamps in a basement on Mill Hill. Records only; nobody takes requests.'} primary={'Book a booth'} secondary={'See the drinks'} />
    </div>
    <div data-slot="template-section"><FeaturesAlternating items={menu} heading={'Drinks and the room'} /></div>
    <div data-slot="template-section"><EventsList heading={'Nights'} events={nights} subheading={'Booths go fast on Thursdays.'} /></div>
    <div data-slot="template-section"><ReviewsSummary reviews={reviews} heading={'Overheard at the bar'} /></div>
    <div data-slot="template-section" data-backdrop="neon-sign">
      <NeonSign text={'OPEN'} speed={0.6} />
      <ContactSplit heading={'Book a booth'} ways={ways} subheading={'Parties up to twelve; for more, ask about the back bar.'} topics={['A booth', 'A party', 'A class', 'Something else']} city={'Leeds'} />
    </div>
    <div data-slot="template-section"><FooterColumns brand={'Lava Lounge'} columns={footer} tagline={'Cocktails like it is 1976.'} legal={'© 2026 Lava Lounge Ltd. Please drink responsibly.'} /></div>
  </main>
</div>
