<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Conference: ShaderConf, two days about graphics on the web: a tunnel of neon rings, a countdown, the schedule, flip-card speakers, tickets, searchable FAQs and a sign-off over ribbons of light.
  import NavbarMega from '@registry/svelte/navbar-mega.svelte'
  import HeroCentered from '@registry/svelte/hero-centered.svelte'
  import CtaCountdown from '@registry/svelte/cta-countdown.svelte'
  import EventsList from '@registry/svelte/events-list.svelte'
  import TeamMembers from '@registry/svelte/team-members.svelte'
  import PricingToggle from '@registry/svelte/pricing-toggle.svelte'
  import FaqSearch from '@registry/svelte/faq-search.svelte'
  import CtaBanner from '@registry/svelte/cta-banner.svelte'
  import FooterColumns from '@registry/svelte/footer-columns.svelte'
  import NeonRings from '@registry-pro/svelte/neon-rings.svelte'
  import LightRibbons from '@registry-pro/svelte/light-ribbons.svelte'
  import { faqs, footer, menus, schedule, speakers, tickets, themeStyle } from '../template-content/conference'
</script>

<div data-slot="template-page">
  <main data-template="conference" data-us="" data-us-scheme="dark" style={themeStyle}>
    <div data-slot="template-section"><NavbarMega brand={'ShaderConf'} menus={menus} links={['Sponsors', '2026']} cta={'Get a ticket'} /></div>
    <div data-slot="template-section" data-backdrop="neon-rings">
      <NeonRings />
      <HeroCentered title={'Two days about pixels that move'} badge={'Lisbon · April 22–23, 2027'} subtitle={'Talks, workshops and an overnight shader jam in a former power station by the river. Every talk streamed free.'} primary={'Get a ticket'} secondary={'See the programme'} />
    </div>
    <div data-slot="template-section"><CtaCountdown title={'Early-bird tickets end in'} until={Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4} subtitle={'€90 off until Friday at midnight, Lisbon time.'} button={'Get early bird'} /></div>
    <div data-slot="template-section"><EventsList heading={'Highlights from the programme'} events={schedule} subheading={'Full schedule with 24 talks and six workshops on the programme page.'} /></div>
    <div data-slot="template-section"><TeamMembers heading={'Speakers'} people={speakers} subheading={'Tap a card to see what they are talking about.'} /></div>
    <div data-slot="template-section"><PricingToggle title={'Tickets'} plans={tickets} subtitle={'Prices include VAT. Sixty free tickets for underrepresented people in graphics.'} yearly={false} /></div>
    <div data-slot="template-section"><FaqSearch title={'Questions'} items={faqs} subtitle={'Or ask us on Discord.'} /></div>
    <div data-slot="template-section" data-backdrop="light-ribbons">
      <LightRibbons />
      <CtaBanner title={'See you by the river'} subtitle={'Bring a laptop. Leave with a shader.'} primary={'Get a ticket'} secondary={'Sponsor'} />
    </div>
    <div data-slot="template-section"><FooterColumns brand={'ShaderConf'} columns={footer} tagline={'Graphics on the web, in Lisbon, every spring.'} legal={'© 2026 ShaderConf Associação.'} /></div>
  </main>
</div>
