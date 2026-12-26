<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Conference: ShaderConf, two days about graphics on the web: a tunnel of neon rings, a countdown, the schedule, flip-card speakers, tickets, searchable FAQs and a sign-off over ribbons of light.
import NavbarMega from '@registry/vue/navbar-mega.vue'
import HeroCentered from '@registry/vue/hero-centered.vue'
import CtaCountdown from '@registry/vue/cta-countdown.vue'
import EventsList from '@registry/vue/events-list.vue'
import TeamMembers from '@registry/vue/team-members.vue'
import PricingToggle from '@registry/vue/pricing-toggle.vue'
import FaqSearch from '@registry/vue/faq-search.vue'
import CtaBanner from '@registry/vue/cta-banner.vue'
import FooterColumns from '@registry/vue/footer-columns.vue'
import NeonRings from '@registry-pro/vue/neon-rings.vue'
import LightRibbons from '@registry-pro/vue/light-ribbons.vue'
import { faqs, footer, menus, schedule, speakers, tickets, theme } from '../template-content/conference'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="conference" data-us="" data-us-scheme="dark" :style="theme">
      <div data-slot="template-section"><NavbarMega :brand="'ShaderConf'" :menus="menus" :links="['Sponsors', '2026']" :cta="'Get a ticket'" /></div>
      <div data-slot="template-section" data-backdrop="neon-rings">
        <NeonRings />
        <HeroCentered :title="'Two days about pixels that move'" :badge="'Lisbon · April 22–23, 2027'" :subtitle="'Talks, workshops and an overnight shader jam in a former power station by the river. Every talk streamed free.'" :primary="'Get a ticket'" :secondary="'See the programme'" />
      </div>
      <div data-slot="template-section"><CtaCountdown :title="'Early-bird tickets end in'" :until="Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4" :subtitle="'€90 off until Friday at midnight, Lisbon time.'" :button="'Get early bird'" /></div>
      <div data-slot="template-section"><EventsList :heading="'Highlights from the programme'" :events="schedule" :subheading="'Full schedule with 24 talks and six workshops on the programme page.'" /></div>
      <div data-slot="template-section"><TeamMembers :heading="'Speakers'" :people="speakers" :subheading="'Tap a card to see what they are talking about.'" /></div>
      <div data-slot="template-section"><PricingToggle :title="'Tickets'" :plans="tickets" :subtitle="'Prices include VAT. Sixty free tickets for underrepresented people in graphics.'" :yearly="false" /></div>
      <div data-slot="template-section"><FaqSearch :title="'Questions'" :items="faqs" :subtitle="'Or ask us on Discord.'" /></div>
      <div data-slot="template-section" data-backdrop="light-ribbons">
        <LightRibbons />
        <CtaBanner :title="'See you by the river'" :subtitle="'Bring a laptop. Leave with a shader.'" :primary="'Get a ticket'" :secondary="'Sponsor'" />
      </div>
      <div data-slot="template-section"><FooterColumns :brand="'ShaderConf'" :columns="footer" :tagline="'Graphics on the web, in Lisbon, every spring.'" :legal="'© 2026 ShaderConf Associação.'" /></div>
    </main>
  </div>
</template>
