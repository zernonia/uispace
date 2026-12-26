<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Design tool: Prismatic, design for motion and 3D: an iridescent knot turning behind the hero, studios, a bento, the workflow told as you scroll, designers’ words, plans and a download over a gradient mesh.
  import NavbarMega from '@registry/svelte/navbar-mega.svelte'
  import HeroCentered from '@registry/svelte/hero-centered.svelte'
  import LogosMarquee from '@registry/svelte/logos-marquee.svelte'
  import FeaturesBento from '@registry/svelte/features-bento.svelte'
  import FeaturesScroll from '@registry/svelte/features-scroll.svelte'
  import TestimonialsMarquee from '@registry/svelte/testimonials-marquee.svelte'
  import PricingToggle from '@registry/svelte/pricing-toggle.svelte'
  import CtaDownload from '@registry/svelte/cta-download.svelte'
  import FooterNewsletter from '@registry/svelte/footer-newsletter.svelte'
  import IridescentKnot from '@registry-pro/svelte/iridescent-knot.svelte'
  import GradientMesh from '@registry/svelte/gradient-mesh.svelte'
  import { footer, menus, plans, platforms, story, studios, tiles, voices, themeStyle } from '../template-content/design-tool'
</script>

<div data-slot="template-page">
  <main data-template="design-tool" data-us="" data-us-scheme="dark" style={themeStyle}>
    <div data-slot="template-section"><NavbarMega brand={'Prismatic'} menus={menus} links={['Pricing', 'Enterprise']} cta={'Start designing'} /></div>
    <div data-slot="template-section" data-backdrop="iridescent-knot">
      <IridescentKnot speed={0.5} />
      <HeroCentered title={'Design things that move'} badge={'New: glass and iridescent materials'} subtitle={'Vectors, 3D and motion on one canvas, with springs instead of keyframes and code your engineers will keep.'} primary={'Start designing'} secondary={'Watch the film'} />
    </div>
    <div data-slot="template-section"><LogosMarquee logos={studios} heading={'Studios designing in Prismatic'} /></div>
    <div data-slot="template-section"><FeaturesBento title={'Motion is design'} items={tiles} subtitle={'Everything you need to make it, and nothing to fight.'} /></div>
    <div data-slot="template-section"><FeaturesScroll heading={'Idea to shipped'} items={story} subheading={'Scroll through a file.'} /></div>
    <div data-slot="template-section"><TestimonialsMarquee title={'Designers say'} items={voices} /></div>
    <div data-slot="template-section"><PricingToggle title={'Free to start'} plans={plans} subtitle={'Viewers are always free.'} /></div>
    <div data-slot="template-section" data-backdrop="gradient-mesh">
      <GradientMesh speed={0.5} />
      <CtaDownload heading={'Prismatic for desktop'} platforms={platforms} subheading={'Offline files, local fonts and the GPU you paid for.'} app={'Prismatic'} version={'3.4'} />
    </div>
    <div data-slot="template-section"><FooterNewsletter brand={'Prismatic'} columns={footer} tagline={'Design things that move.'} note={'Made in Copenhagen'} /></div>
  </main>
</div>
