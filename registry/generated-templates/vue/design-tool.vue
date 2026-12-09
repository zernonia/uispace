<script setup lang="ts">
// Design tool: Prismatic, design for motion and 3D: an iridescent knot turning behind the hero, studios, a bento, the workflow told as you scroll, designers’ words, plans and a download over a gradient mesh.
import NavbarMega from './components/uiverse/navbar-mega.vue'
import HeroCentered from './components/uiverse/hero-centered.vue'
import LogosMarquee from './components/uiverse/logos-marquee.vue'
import FeaturesBento from './components/uiverse/features-bento.vue'
import FeaturesScroll from './components/uiverse/features-scroll.vue'
import TestimonialsMarquee from './components/uiverse/testimonials-marquee.vue'
import PricingToggle from './components/uiverse/pricing-toggle.vue'
import CtaDownload from './components/uiverse/cta-download.vue'
import FooterNewsletter from './components/uiverse/footer-newsletter.vue'
import IridescentKnot from './components/uiverse-pro/iridescent-knot.vue'
import GradientMesh from './components/uiverse-pro/gradient-mesh.vue'
import { footer, menus, plans, platforms, story, studios, tiles, voices, theme } from './content'
</script>

<template>
  <main data-template="design-tool" data-uv-scheme="dark" :style="theme">
    <div data-slot="template-section"><NavbarMega :brand="'Prismatic'" :menus="menus" :links="['Pricing', 'Enterprise']" :cta="'Start designing'" /></div>
    <div data-slot="template-section" data-backdrop="iridescent-knot">
      <IridescentKnot :speed="0.5" />
      <HeroCentered :badge="'New: glass and iridescent materials'" :title="'Design things that move'" :subtitle="'Vectors, 3D and motion on one canvas, with springs instead of keyframes and code your engineers will keep.'" :primary="'Start designing'" :secondary="'Watch the film'" />
    </div>
    <div data-slot="template-section"><LogosMarquee :heading="'Studios designing in Prismatic'" :logos="studios" /></div>
    <div data-slot="template-section"><FeaturesBento :title="'Motion is design'" :subtitle="'Everything you need to make it, and nothing to fight.'" :items="tiles" /></div>
    <div data-slot="template-section"><FeaturesScroll :heading="'Idea to shipped'" :subheading="'Scroll through a file.'" :items="story" /></div>
    <div data-slot="template-section"><TestimonialsMarquee :title="'Designers say'" :items="voices" /></div>
    <div data-slot="template-section"><PricingToggle :title="'Free to start'" :subtitle="'Viewers are always free.'" :plans="plans" /></div>
    <div data-slot="template-section" data-backdrop="gradient-mesh">
      <GradientMesh :speed="0.5" />
      <CtaDownload :heading="'Prismatic for desktop'" :subheading="'Offline files, local fonts and the GPU you paid for.'" :app="'Prismatic'" :version="'3.4'" :platforms="platforms" />
    </div>
    <div data-slot="template-section"><FooterNewsletter :brand="'Prismatic'" :tagline="'Design things that move.'" :columns="footer" :note="'Made in Copenhagen'" /></div>
  </main>
</template>
