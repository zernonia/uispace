<script lang="ts">
  // Cocktail bar: Lava Lounge, a 1970s cocktail bar: lava lamps glowing behind the hero, drinks and the room, nights to book, reviews and a contact half under a buzzing neon sign.
  import Navbar from './components/uiverse/navbar.svelte'
  import HeroCentered from './components/uiverse/hero-centered.svelte'
  import FeaturesAlternating from './components/uiverse/features-alternating.svelte'
  import EventsList from './components/uiverse/events-list.svelte'
  import ReviewsSummary from './components/uiverse/reviews-summary.svelte'
  import ContactSplit from './components/uiverse/contact-split.svelte'
  import FooterColumns from './components/uiverse/footer-columns.svelte'
  import LavaLamp from './components/uiverse-pro/lava-lamp.svelte'
  import NeonSign from './components/uiverse-pro/neon-sign.svelte'
  import { footer, menu, nav, nights, reviews, ways, themeStyle } from './content'
</script>

<main data-template="cocktail-bar" data-uv-scheme="dark" style={themeStyle}>
  <div data-slot="template-section"><Navbar brand={'Lava Lounge'} links={nav} value={'drinks'} cta={'Book a booth'} /></div>
  <div data-slot="template-section" data-backdrop="lava-lamp">
    <LavaLamp speed={0.6} />
    <HeroCentered badge={'Open Wednesday to Sunday from 5'} title={'Pour one out for 1976'} subtitle={'Seventies cocktails, fondue and sixty lava lamps in a basement on Mill Hill. Records only; nobody takes requests.'} primary={'Book a booth'} secondary={'See the drinks'} />
  </div>
  <div data-slot="template-section"><FeaturesAlternating heading={'Drinks and the room'} items={menu} /></div>
  <div data-slot="template-section"><EventsList heading={'Nights'} subheading={'Booths go fast on Thursdays.'} events={nights} /></div>
  <div data-slot="template-section"><ReviewsSummary reviews={reviews} heading={'Overheard at the bar'} /></div>
  <div data-slot="template-section" data-backdrop="neon-sign">
    <NeonSign text={'OPEN'} speed={0.6} />
    <ContactSplit heading={'Book a booth'} subheading={'Parties up to twelve; for more, ask about the back bar.'} ways={ways} city={'Leeds'} topics={['A booth', 'A party', 'A class', 'Something else']} />
  </div>
  <div data-slot="template-section"><FooterColumns brand={'Lava Lounge'} tagline={'Cocktails like it is 1976.'} columns={footer} legal={'© 2026 Lava Lounge Ltd. Please drink responsibly.'} /></div>
</main>
