<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Cocktail bar: Lava Lounge, a 1970s cocktail bar: lava lamps glowing behind the hero, drinks and the room, nights to book, reviews and a contact half under a buzzing neon sign.
import Navbar from '@registry/vue/navbar.vue'
import HeroCentered from '@registry/vue/hero-centered.vue'
import FeaturesAlternating from '@registry/vue/features-alternating.vue'
import EventsList from '@registry/vue/events-list.vue'
import ReviewsSummary from '@registry/vue/reviews-summary.vue'
import ContactSplit from '@registry/vue/contact-split.vue'
import FooterColumns from '@registry/vue/footer-columns.vue'
import LavaLamp from '@registry-pro/vue/lava-lamp.vue'
import NeonSign from '@registry-pro/vue/neon-sign.vue'
import { footer, menu, nav, nights, reviews, ways, theme } from '../template-content/cocktail-bar'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="cocktail-bar" data-us="" data-us-scheme="dark" :style="theme">
      <div data-slot="template-section"><Navbar :brand="'Lava Lounge'" :links="nav" :value="'drinks'" :cta="'Book a booth'" /></div>
      <div data-slot="template-section" data-backdrop="lava-lamp">
        <LavaLamp :speed="0.6" />
        <HeroCentered :title="'Pour one out for 1976'" :badge="'Open Wednesday to Sunday from 5'" :subtitle="'Seventies cocktails, fondue and sixty lava lamps in a basement on Mill Hill. Records only; nobody takes requests.'" :primary="'Book a booth'" :secondary="'See the drinks'" />
      </div>
      <div data-slot="template-section"><FeaturesAlternating :items="menu" :heading="'Drinks and the room'" /></div>
      <div data-slot="template-section"><EventsList :heading="'Nights'" :events="nights" :subheading="'Booths go fast on Thursdays.'" /></div>
      <div data-slot="template-section"><ReviewsSummary :reviews="reviews" :heading="'Overheard at the bar'" /></div>
      <div data-slot="template-section" data-backdrop="neon-sign">
        <NeonSign :text="'OPEN'" :speed="0.6" />
        <ContactSplit :heading="'Book a booth'" :ways="ways" :subheading="'Parties up to twelve; for more, ask about the back bar.'" :topics="['A booth', 'A party', 'A class', 'Something else']" :city="'Leeds'" />
      </div>
      <div data-slot="template-section"><FooterColumns :brand="'Lava Lounge'" :columns="footer" :tagline="'Cocktails like it is 1976.'" :legal="'© 2026 Lava Lounge Ltd. Please drink responsibly.'" /></div>
    </main>
  </div>
</template>
