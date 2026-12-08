<script setup lang="ts">
// SaaS landing page: A complete product landing page: announcement, hero with a rotating word, logos, features as tabs, stats, testimonials, pricing, FAQ and a closing CTA.
import BannerAnnouncement from './components/uiverse/banner-announcement.vue'
import Navbar from './components/uiverse/navbar.vue'
import HeroRotating from './components/uiverse/hero-rotating.vue'
import LogosMarquee from './components/uiverse/logos-marquee.vue'
import FeaturesTabs from './components/uiverse/features-tabs.vue'
import StatsCards from './components/uiverse/stats-cards.vue'
import TestimonialsCarousel from './components/uiverse/testimonials-carousel.vue'
import PricingToggle from './components/uiverse/pricing-toggle.vue'
import FaqSplit from './components/uiverse/faq-split.vue'
import CtaBanner from './components/uiverse/cta-banner.vue'
import FooterColumns from './components/uiverse/footer-columns.vue'
import { faqs, featureTabs, footerColumns, heroWords, logoNames, navLinks, plans, statCards, testimonials } from './content'
</script>

<template>
  <main>
    <BannerAnnouncement :tag="'New'" :text="'Twenty new blocks just landed, from pricing sliders to cookie notices.'" :link="'See what’s new'" />
    <Navbar :brand="'Acme'" :links="navLinks" :value="'product'" :cta="'Get started'" />
    <HeroRotating :title="'Build interfaces that'" :words="heroWords" :subtitle="'Components with real springs and gestures, for React, Vue, Svelte, Solid, Angular and the web.'" :secondary="'Read the docs'" />
    <LogosMarquee :heading="'Trusted by teams shipping every day'" :logos="logoNames" />
    <FeaturesTabs :title="'One library, every surface'" :subtitle="'Pick a tab or let it play.'" :items="featureTabs" />
    <StatsCards :items="statCards" />
    <TestimonialsCarousel :heading="'Loved by people who ship'" :items="testimonials" />
    <PricingToggle :title="'Simple pricing'" :subtitle="'Start free. Upgrade when your team grows.'" :plans="plans" />
    <FaqSplit :title="'Questions, answered'" :subtitle="'Can’t find what you need? Write to us and a person will reply.'" :items="faqs" />
    <CtaBanner :title="'Ship motion you’re proud of'" :subtitle="'Start with the open components today. Upgrade to Pro when you want the WebGL scenes.'" :primary="'Start building'" :secondary="'Talk to us'" />
    <FooterColumns :brand="'Acme'" :tagline="'Interfaces that move the way people expect.'" :columns="footerColumns" :legal="'© 2026 Acme Inc. All rights reserved.'" />
  </main>
</template>
