<script setup lang="ts">
// Product launch: A launch page that counts down: announcement bar, centred hero, countdown, features in alternating rows, a testimonial marquee and searchable FAQs.
import BannerAnnouncement from './components/uiverse/banner-announcement.vue'
import Navbar from './components/uiverse/navbar.vue'
import HeroCentered from './components/uiverse/hero-centered.vue'
import CtaCountdown from './components/uiverse/cta-countdown.vue'
import FeaturesAlternating from './components/uiverse/features-alternating.vue'
import TestimonialsMarquee from './components/uiverse/testimonials-marquee.vue'
import FaqSearch from './components/uiverse/faq-search.vue'
import FooterColumns from './components/uiverse/footer-columns.vue'
import { faqs, featureRows, footerColumns, navLinks, testimonials } from './content'
</script>

<template>
  <main>
    <BannerAnnouncement :tag="'New'" :text="'Twenty new blocks just landed, from pricing sliders to cookie notices.'" :link="'See what’s new'" />
    <Navbar :brand="'Acme'" :links="navLinks" :value="'product'" :cta="'Get started'" />
    <HeroCentered :badge="'50 Pro shaders are here'" :title="'Motion that feels native, in every framework'" :subtitle="'One behaviour core and generated adapters for React, Vue, Svelte, Solid, Angular and Web Components.'" :primary="'Browse components'" :secondary="'Read the docs'" />
    <CtaCountdown :title="'uiverse Pro 2.0 launches soon'" :subtitle="'Forty new WebGL scenes and a block builder. Get a reminder when it’s out.'" :until="Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4" />
    <FeaturesAlternating :heading="'Built for the details'" :items="featureRows" />
    <TestimonialsMarquee :title="'Loved by people who ship'" :items="testimonials" />
    <FaqSearch :title="'How can we help?'" :subtitle="'Search the questions people ask most.'" :items="faqs" />
    <FooterColumns :brand="'Acme'" :tagline="'Interfaces that move the way people expect.'" :columns="footerColumns" :legal="'© 2026 Acme Inc. All rights reserved.'" />
  </main>
</template>
