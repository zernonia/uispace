<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Developer tool: Kiln, preview deployments for every pull request: a dark, lime-accented page with a terminal hero, three steps, a bento of build stats and a live CLI, integrations and usage pricing.
import Navbar from '@registry/vue/navbar.vue'
import HeroTerminal from '@registry/vue/hero-terminal.vue'
import LogosMarquee from '@registry/vue/logos-marquee.vue'
import FeaturesSteps from '@registry/vue/features-steps.vue'
import BentoProduct from '@registry/vue/bento-product.vue'
import IntegrationsGrid from '@registry/vue/integrations-grid.vue'
import PricingSlider from '@registry/vue/pricing-slider.vue'
import TestimonialsMarquee from '@registry/vue/testimonials-marquee.vue'
import CtaEmail from '@registry/vue/cta-email.vue'
import FooterColumns from '@registry/vue/footer-columns.vue'
import { bento, footer, included, integrations, minutes, nav, steps, teams, testimonials, theme } from '../template-content/developer-tool'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="developer-tool" data-us-scheme="dark" data-template-look="guides" :style="theme">
      <div data-slot="template-section"><Navbar :brand="'kiln'" :links="nav" :value="'docs'" :cta="'Deploy a preview'" /></div>
      <div data-slot="template-section"><HeroTerminal :badge="'v2 · database branching is here'" :title="'A preview for every pull request, in 400ms'" :subtitle="'Kiln boots your branch with its own URL, its own database and real seed data, then tears it down when you merge.'" :command="'npx kiln init'" :output="'Ready in 412ms. pr-482.kiln.dev'" :primary="'Read the quickstart'" /></div>
      <div data-slot="template-section"><LogosMarquee :heading="'Shipping previews at'" :logos="teams" /></div>
      <div data-slot="template-section"><FeaturesSteps :title="'Three commands. Then you forget it exists.'" :subtitle="'No YAML, no dashboards to babysit.'" :items="steps" /></div>
      <div data-slot="template-section"><BentoProduct :eyebrow="'Under the hood'" :title="'Fast because it remembers'" :cards="bento" :subtitle="'Every build warms the cache for the next one.'" /></div>
      <div data-slot="template-section"><IntegrationsGrid :title="'Plugs into the stack you have'" :subtitle="'Git hosts, databases, issue trackers and the tools that test it all.'" :items="integrations" /></div>
      <div data-slot="template-section"><PricingSlider :title="'Pay for build minutes, nothing else'" :subtitle="'Previews, seats and database branches are unlimited on every plan.'" :unit="'build minutes a month'" :stops="minutes" :index="2" :features="included" :cta="'Deploy a preview'" /></div>
      <div data-slot="template-section"><TestimonialsMarquee :title="'Reviewers click links now'" :items="testimonials" /></div>
      <div data-slot="template-section"><CtaEmail :title="'Get the changelog, monthly'" :subtitle="'What shipped, what broke and what we learned. No marketing.'" :placeholder="'you@company.dev'" :button="'Subscribe'" /></div>
      <div data-slot="template-section"><FooterColumns :brand="'kiln'" :tagline="'Preview deployments for every pull request.'" :columns="footer" :legal="'© 2026 Kiln Systems, Inc.'" /></div>
    </main>
  </div>
</template>
