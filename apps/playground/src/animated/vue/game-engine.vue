<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Game engine: Facet, a small fast 3D engine for the web: a low-poly planet turning behind a terminal hero, why it is different, integrations, the showcase, plans and a banner in spinning voxel letters.
import NavbarMega from '@registry/vue/navbar-mega.vue'
import HeroTerminal from '@registry/vue/hero-terminal.vue'
import FeaturesList from '@registry/vue/features-list.vue'
import IntegrationsGrid from '@registry/vue/integrations-grid.vue'
import BlogFeatured from '@registry/vue/blog-featured.vue'
import PricingToggle from '@registry/vue/pricing-toggle.vue'
import CtaBanner from '@registry/vue/cta-banner.vue'
import FooterColumns from '@registry/vue/footer-columns.vue'
import LowPolyPlanet from '@registry-pro/vue/low-poly-planet.vue'
import VoxelText from '@registry-pro/vue/voxel-text.vue'
import { footer, integrations, menus, plans, reasons, showcase, theme } from '../template-content/game-engine'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="game-engine" data-us="" data-us-scheme="dark" data-template-look="guides" :style="theme">
      <div data-slot="template-section"><NavbarMega :brand="'facet'" :menus="menus" :links="['Showcase', 'Pricing']" :cta="'Get started'" /></div>
      <div data-slot="template-section" data-backdrop="low-poly-planet">
        <LowPolyPlanet :speed="0.5" />
        <HeroTerminal :title="'Ship 3D games that load instantly'" :command="'npm create facet@latest'" :badge="'Facet 2.0: compute shaders'" :subtitle="'A WebGPU engine with an editor inside your dev server. Forty-one kilobytes to a spinning cube.'" :primary="'Read the docs'" />
      </div>
      <div data-slot="template-section"><FeaturesList :heading="'Small, fast, typed'" :items="reasons" :subheading="'An engine that gets out of the way.'" :eyebrow="'Why Facet'" :button="'See examples'" /></div>
      <div data-slot="template-section"><IntegrationsGrid :title="'Plays well with'" :items="integrations" :subtitle="'Your tools, from Blender to Steam.'" /></div>
      <div data-slot="template-section"><BlogFeatured :heading="'Showcase and releases'" :posts="showcase" :subheading="'What people are making.'" /></div>
      <div data-slot="template-section"><PricingToggle :title="'Open source, with help when you need it'" :plans="plans" :subtitle="'The engine is MIT. Studio adds the services.'" /></div>
      <div data-slot="template-section" data-backdrop="voxel-text">
        <VoxelText :text="'FACET'" :speed="0.6" />
        <CtaBanner :title="'Jam #32 starts Friday'" :subtitle="'Theme revealed at 18:00 UTC. Forty-eight hours. Prizes.'" :primary="'Join the jam'" :secondary="'Past winners'" />
      </div>
      <div data-slot="template-section"><FooterColumns :brand="'facet'" :columns="footer" :tagline="'3D for the web.'" :legal="'© 2026 Facet contributors. MIT licensed.'" /></div>
    </main>
  </div>
</template>
