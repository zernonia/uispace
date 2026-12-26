<script setup lang="ts">
// SaaS landing page: Tally, invoicing for small studios: a hero with the real app in it, features whose screens slide in, a bento of live product moments, reviews, pricing and FAQ, framed by hairline layout guides.
import BannerAnnouncement from './components/uispace/banner-announcement.vue'
import Navbar from './components/uispace/navbar.vue'
import HeroProduct from './components/uispace/hero-product.vue'
import LogosMarquee from './components/uispace/logos-marquee.vue'
import FeaturesShowcase from './components/uispace/features-showcase.vue'
import BentoProduct from './components/uispace/bento-product.vue'
import TestimonialsGrid from './components/uispace/testimonials-grid.vue'
import PricingToggle from './components/uispace/pricing-toggle.vue'
import FaqSplit from './components/uispace/faq-split.vue'
import CtaBanner from './components/uispace/cta-banner.vue'
import FooterColumns from './components/uispace/footer-columns.vue'
import { app, bento, faqs, footer, nav, plans, reviews, showcase, studios, theme } from './content'
</script>

<template>
  <main data-template="saas-landing" data-us="" data-us-scheme="light" data-template-look="guides" :style="theme">
    <div data-slot="template-section"><BannerAnnouncement :text="'Bank matching now handles split payments.'" :tag="'New'" :link="'Read how'" /></div>
    <div data-slot="template-section"><Navbar :brand="'Tally'" :links="nav" :value="'product'" :cta="'Start free'" /></div>
    <div data-slot="template-section"><HeroProduct :title="'Get paid before the coffee gets cold'" :app="app" :badge="'Invoices now chase themselves'" :highlight="'coffee gets cold'" :subtitle="'Tally sends the invoice, nudges the client on day three and matches the payment when it lands, so the studio can get back to the work.'" :primary="'Start a free month'" :secondary="'See it in 90 seconds'" :note="'No card needed. Leave by deleting your account.'" /></div>
    <div data-slot="template-section"><LogosMarquee :logos="studios" :heading="'2,400 studios send their invoices with Tally'" /></div>
    <div data-slot="template-section"><FeaturesShowcase :title="'Everything between “sent” and “paid”'" :items="showcase" :eyebrow="'Inside Tally'" :subtitle="'Four screens you will actually use. The rest of the app stays out of your way.'" /></div>
    <div data-slot="template-section"><BentoProduct :title="'Less admin. Same clients, fewer awkward emails.'" :cards="bento" :eyebrow="'Why studios switch'" /></div>
    <div data-slot="template-section"><TestimonialsGrid :title="'Studios that stopped chasing'" :items="reviews" :subtitle="'From one-person illustration studios to twelve-seat agencies.'" /></div>
    <div data-slot="template-section"><PricingToggle :title="'Priced like a tool, not a tax'" :plans="plans" :subtitle="'Free for your first five invoices a month. No fees on bank transfers, ever.'" /></div>
    <div data-slot="template-section"><FaqSplit :title="'Before you switch'" :items="faqs" :subtitle="'Still unsure? Email hello@tally.studio and a person who builds Tally will answer.'" /></div>
    <div data-slot="template-section"><CtaBanner :title="'Send your next invoice from Tally'" :subtitle="'Import your clients in two minutes. Your first month on Studio is on us.'" :primary="'Start a free month'" :secondary="'Book a walkthrough'" /></div>
    <div data-slot="template-section"><FooterColumns :brand="'Tally'" :columns="footer" :tagline="'Invoicing for studios who would rather be making things.'" :legal="'© 2026 Tally Labs Ltd. Made in Bristol.'" /></div>
  </main>
</template>
