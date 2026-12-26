<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Freight forwarder: Meridian Freight, shipping with live tracking: a globe turning behind the hero, carriers, numbers that count up, the journey told as you scroll, a customer story, volume pricing and a field of dots.
  import NavbarMega from '@registry/svelte/navbar-mega.svelte'
  import HeroCentered from '@registry/svelte/hero-centered.svelte'
  import LogosCycle from '@registry/svelte/logos-cycle.svelte'
  import StatsCounters from '@registry/svelte/stats-counters.svelte'
  import FeaturesScroll from '@registry/svelte/features-scroll.svelte'
  import CaseStudy from '@registry/svelte/case-study.svelte'
  import PricingSlider from '@registry/svelte/pricing-slider.svelte'
  import CtaEmail from '@registry/svelte/cta-email.svelte'
  import FooterColumns from '@registry/svelte/footer-columns.svelte'
  import Globe from '@registry-pro/svelte/globe.svelte'
  import DotField from '@registry/svelte/dot-field.svelte'
  import { carriers, footer, included, menus, numbers, results, steps, volume, themeStyle } from '../template-content/logistics'
</script>

<div data-slot="template-page">
  <main data-template="logistics" data-us="" data-us-scheme="dark" data-template-look="guides" style={themeStyle}>
    <div data-slot="template-section"><NavbarMega brand={'Meridian'} menus={menus} links={['Pricing', 'Track']} cta={'Get a quote'} /></div>
    <div data-slot="template-section" data-backdrop="globe">
      <Globe speed={0.5} />
      <HeroCentered title={'Ship anywhere, and know where it is'} badge={'Live tracking on every container'} subtitle={'Ocean, air and rail across 142 ports, with customs filed for you and a real person who answers the phone.'} primary={'Get a quote'} secondary={'Track a shipment'} />
    </div>
    <div data-slot="template-section"><LogosCycle logos={carriers} heading={'Booking space with'} /></div>
    <div data-slot="template-section"><StatsCounters items={numbers} heading={'This year on Meridian'} subtitle={'Updated every Monday.'} /></div>
    <div data-slot="template-section"><FeaturesScroll heading={'From quote to quayside'} items={steps} subheading={'Scroll through a shipment.'} /></div>
    <div data-slot="template-section"><CaseStudy company={'Oakleaf Home'} quote={'We ship 900 containers a year from Asia. Meridian cut late deliveries by forty percent and nobody chases paperwork any more.'} author={'Grace Lin'} metrics={results} byline={'Head of supply chain, Oakleaf Home'} hue={220} /></div>
    <div data-slot="template-section"><PricingSlider title={'Platform pricing'} unit={'shipments a year'} stops={volume} subtitle={'Freight is quoted per shipment. The platform is priced by volume.'} index={1} features={included} /></div>
    <div data-slot="template-section" data-backdrop="dot-field">
      <DotField />
      <CtaEmail title={'Rates move. We tell you first.'} subtitle={'A weekly note on freight rates and port delays.'} placeholder={'you@company.com'} button={'Subscribe'} />
    </div>
    <div data-slot="template-section"><FooterColumns brand={'Meridian Freight'} columns={footer} tagline={'Shipping you can see.'} legal={'© 2026 Meridian Freight Ltd.'} /></div>
  </main>
</div>
