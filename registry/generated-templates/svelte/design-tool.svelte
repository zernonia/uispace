<script lang="ts">
  // Design tool: Prismatic, design for motion and 3D: an iridescent knot turning behind the hero, studios, a bento, the workflow told as you scroll, designers’ words, plans and a download over a gradient mesh.
  import NavbarMega from './components/uispace/navbar-mega.svelte'
  import HeroCentered from './components/uispace/hero-centered.svelte'
  import LogosMarquee from './components/uispace/logos-marquee.svelte'
  import FeaturesBento from './components/uispace/features-bento.svelte'
  import FeaturesScroll from './components/uispace/features-scroll.svelte'
  import TestimonialsMarquee from './components/uispace/testimonials-marquee.svelte'
  import PricingToggle from './components/uispace/pricing-toggle.svelte'
  import CtaDownload from './components/uispace/cta-download.svelte'
  import FooterNewsletter from './components/uispace/footer-newsletter.svelte'
  import IridescentKnot from './components/uispace-pro/iridescent-knot.svelte'
  import GradientMesh from './components/uispace/gradient-mesh.svelte'
  import { footer, menus, plans, platforms, story, studios, tiles, voices, themeStyle } from './content'
</script>

<main data-template="design-tool" data-us-scheme="dark" style={themeStyle}>
  <div data-slot="template-section"><NavbarMega brand={'Prismatic'} menus={menus} links={['Pricing', 'Enterprise']} cta={'Start designing'} /></div>
  <div data-slot="template-section" data-backdrop="iridescent-knot">
    <IridescentKnot speed={0.5} />
    <HeroCentered badge={'New: glass and iridescent materials'} title={'Design things that move'} subtitle={'Vectors, 3D and motion on one canvas, with springs instead of keyframes and code your engineers will keep.'} primary={'Start designing'} secondary={'Watch the film'} />
  </div>
  <div data-slot="template-section"><LogosMarquee heading={'Studios designing in Prismatic'} logos={studios} /></div>
  <div data-slot="template-section"><FeaturesBento title={'Motion is design'} subtitle={'Everything you need to make it, and nothing to fight.'} items={tiles} /></div>
  <div data-slot="template-section"><FeaturesScroll heading={'Idea to shipped'} subheading={'Scroll through a file.'} items={story} /></div>
  <div data-slot="template-section"><TestimonialsMarquee title={'Designers say'} items={voices} /></div>
  <div data-slot="template-section"><PricingToggle title={'Free to start'} subtitle={'Viewers are always free.'} plans={plans} /></div>
  <div data-slot="template-section" data-backdrop="gradient-mesh">
    <GradientMesh speed={0.5} />
    <CtaDownload heading={'Prismatic for desktop'} subheading={'Offline files, local fonts and the GPU you paid for.'} app={'Prismatic'} version={'3.4'} platforms={platforms} />
  </div>
  <div data-slot="template-section"><FooterNewsletter brand={'Prismatic'} tagline={'Design things that move.'} columns={footer} note={'Made in Copenhagen'} heading={'Get the monthly drop'} text={'New components, blocks and the stories behind them. One email a month.'} /></div>
</main>
