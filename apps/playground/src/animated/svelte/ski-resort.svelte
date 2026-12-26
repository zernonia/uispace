<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Ski resort: Whitepeak, a family-run ski resort: snow swirling in a globe behind the hero, the mountain and the school, lessons with places left, passes compared, reviews and a contact half.
  import NavbarMega from '@registry/svelte/navbar-mega.svelte'
  import HeroCentered from '@registry/svelte/hero-centered.svelte'
  import FeaturesAlternating from '@registry/svelte/features-alternating.svelte'
  import EventsList from '@registry/svelte/events-list.svelte'
  import PricingCompare from '@registry/svelte/pricing-compare.svelte'
  import ReviewsSummary from '@registry/svelte/reviews-summary.svelte'
  import ContactSplit from '@registry/svelte/contact-split.svelte'
  import FooterNewsletter from '@registry/svelte/footer-newsletter.svelte'
  import SnowGlobe from '@registry-pro/svelte/snow-globe.svelte'
  import { compare, footer, lessons, menus, reviews, slopes, tiers, ways, themeStyle } from '../template-content/ski-resort'
</script>

<div data-slot="template-page">
  <main data-template="ski-resort" data-us="" data-us-scheme="light" style={themeStyle}>
    <div data-slot="template-section"><NavbarMega brand={'Whitepeak'} menus={menus} links={['Snow report', 'Passes']} cta={'Book your week'} /></div>
    <div data-slot="template-section" data-backdrop="snow-globe">
      <SnowGlobe speed={0.5} />
      <HeroCentered title={'A mountain with room to ski'} badge={'142 cm on top · all lifts open'} subtitle={'Sixty-four kilometres, capped lift passes and a ski school where most kids ski the blue by Friday.'} primary={'Book your week'} secondary={'Today’s snow report'} />
    </div>
    <div data-slot="template-section"><FeaturesAlternating items={slopes} heading={'The mountain and the school'} /></div>
    <div data-slot="template-section"><EventsList heading={'Lessons with space'} events={lessons} subheading={'Groups of six, the same instructor all week.'} /></div>
    <div data-slot="template-section"><PricingCompare title={'Lift passes'} plans={tiers} rows={compare} /></div>
    <div data-slot="template-section"><ReviewsSummary reviews={reviews} heading={'Families say'} /></div>
    <div data-slot="template-section"><ContactSplit heading={'Plan your week'} ways={ways} subheading={'We help with lessons, hire and where to stay.'} topics={['A week', 'Ski school', 'Groups', 'Something else']} city={'Tyrol'} /></div>
    <div data-slot="template-section"><FooterNewsletter brand={'Whitepeak'} columns={footer} tagline={'A mountain with room to ski.'} note={'Tyrol, Austria'} /></div>
  </main>
</div>
