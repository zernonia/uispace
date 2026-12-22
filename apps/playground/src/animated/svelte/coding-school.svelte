<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Online school: Fractal School, courses in creative coding: an endlessly morphing Julia set behind a rotating word, courses in tabs, a library, students, plans, searchable answers and a banner on Truchet tiles.
  import Navbar from '@registry/svelte/navbar.svelte'
  import HeroRotating from '@registry/svelte/hero-rotating.svelte'
  import FeaturesTabs from '@registry/svelte/features-tabs.svelte'
  import ResourceLibrary from '@registry/svelte/resource-library.svelte'
  import TestimonialsMarquee from '@registry/svelte/testimonials-marquee.svelte'
  import PricingToggle from '@registry/svelte/pricing-toggle.svelte'
  import FaqSearch from '@registry/svelte/faq-search.svelte'
  import CtaBanner from '@registry/svelte/cta-banner.svelte'
  import FooterNewsletter from '@registry/svelte/footer-newsletter.svelte'
  import JuliaFractal from '@registry-pro/svelte/julia-fractal.svelte'
  import Truchet from '@registry-pro/svelte/truchet.svelte'
  import { courses, faqs, footer, library, nav, plans, voices, words, themeStyle } from '../template-content/coding-school'
</script>

<div data-slot="template-page">
  <main data-template="coding-school" data-us-scheme="dark" style={themeStyle}>
    <div data-slot="template-section"><Navbar brand={'fractal.school'} links={nav} value={'courses'} cta={'Enrol'} /></div>
    <div data-slot="template-section" data-backdrop="julia-fractal">
      <JuliaFractal speed={0.5} />
      <HeroRotating title={'Learn to make'} words={words} subtitle={'Online courses in creative coding, taught by artists who ship. Start with a gradient; finish with a world.'} secondary={'Free library'} primary={'See the courses'} />
    </div>
    <div data-slot="template-section"><FeaturesTabs title={'Courses'} subtitle={'Pick one or take them all.'} items={courses} /></div>
    <div data-slot="template-section"><ResourceLibrary heading={'Free library'} subheading={'Guides, videos and starter repos.'} resources={library} /></div>
    <div data-slot="template-section"><TestimonialsMarquee title={'Students'} items={voices} /></div>
    <div data-slot="template-section"><PricingToggle title={'Start free'} subtitle={'Pay when you want the courses.'} plans={plans} /></div>
    <div data-slot="template-section"><FaqSearch title={'Questions'} subtitle={'Search, or ask in Discord.'} items={faqs} /></div>
    <div data-slot="template-section" data-backdrop="truchet">
      <Truchet speed={0.5} />
      <CtaBanner title={'Your first shader is ten minutes away'} subtitle={'Open the editor; no sign-up needed.'} primary={'Start lesson one'} secondary={'See the gallery'} />
    </div>
    <div data-slot="template-section"><FooterNewsletter brand={'fractal.school'} tagline={'Creative coding, taught well.'} columns={footer} note={'Taught from Berlin'} heading={'Get the monthly drop'} text={'New components, blocks and the stories behind them. One email a month.'} /></div>
  </main>
</div>
