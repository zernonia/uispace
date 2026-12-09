<script setup lang="ts">
// Game engine: Facet, a small fast 3D engine for the web: a low-poly planet turning behind a terminal hero, why it is different, integrations, the showcase, plans and a banner in spinning voxel letters.
import NavbarMega from './components/uiverse/navbar-mega.vue'
import HeroTerminal from './components/uiverse/hero-terminal.vue'
import FeaturesList from './components/uiverse/features-list.vue'
import IntegrationsGrid from './components/uiverse/integrations-grid.vue'
import BlogFeatured from './components/uiverse/blog-featured.vue'
import PricingToggle from './components/uiverse/pricing-toggle.vue'
import CtaBanner from './components/uiverse/cta-banner.vue'
import FooterColumns from './components/uiverse/footer-columns.vue'
import LowPolyPlanet from './components/uiverse-pro/low-poly-planet.vue'
import VoxelText from './components/uiverse-pro/voxel-text.vue'
import { footer, integrations, menus, plans, reasons, showcase, theme } from './content'
</script>

<template>
  <main data-template="game-engine" data-uv-scheme="dark" data-template-look="guides" :style="theme">
    <div data-slot="template-section"><NavbarMega :brand="'facet'" :menus="menus" :links="['Showcase', 'Pricing']" :cta="'Get started'" /></div>
    <div data-slot="template-section" data-backdrop="low-poly-planet">
      <LowPolyPlanet :speed="0.5" />
      <HeroTerminal :badge="'Facet 2.0: compute shaders'" :title="'Ship 3D games that load instantly'" :subtitle="'A WebGPU engine with an editor inside your dev server. Forty-one kilobytes to a spinning cube.'" :command="'npm create facet@latest'" :primary="'Read the docs'" />
    </div>
    <div data-slot="template-section"><FeaturesList :heading="'Small, fast, typed'" :subheading="'An engine that gets out of the way.'" :eyebrow="'Why Facet'" :items="reasons" :button="'See examples'" /></div>
    <div data-slot="template-section"><IntegrationsGrid :title="'Plays well with'" :subtitle="'Your tools, from Blender to Steam.'" :items="integrations" /></div>
    <div data-slot="template-section"><BlogFeatured :heading="'Showcase and releases'" :subheading="'What people are making.'" :posts="showcase" /></div>
    <div data-slot="template-section"><PricingToggle :title="'Open source, with help when you need it'" :subtitle="'The engine is MIT. Studio adds the services.'" :plans="plans" /></div>
    <div data-slot="template-section" data-backdrop="voxel-text">
      <VoxelText :text="'FACET'" :speed="0.6" />
      <CtaBanner :title="'Jam #32 starts Friday'" :subtitle="'Theme revealed at 18:00 UTC. Forty-eight hours. Prizes.'" :primary="'Join the jam'" :secondary="'Past winners'" />
    </div>
    <div data-slot="template-section"><FooterColumns :brand="'facet'" :tagline="'3D for the web.'" :columns="footer" :legal="'© 2026 Facet contributors. MIT licensed.'" /></div>
  </main>
</template>
