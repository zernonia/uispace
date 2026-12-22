<script setup lang="ts">
// Meditation app: Still, three-minute meditations: a soft sage page that breathes, with a sphere that rises and settles behind the hero, practices that open as you hover, a welcome flow, reviews, two plans and aurora behind the sign-off.
import Navbar from './components/uispace/navbar.vue'
import HeroCentered from './components/uispace/hero-centered.vue'
import FeaturesList from './components/uispace/features-list.vue'
import OnboardingWelcome from './components/uispace/onboarding-welcome.vue'
import TestimonialsGrid from './components/uispace/testimonials-grid.vue'
import PricingToggle from './components/uispace/pricing-toggle.vue'
import FaqSplit from './components/uispace/faq-split.vue'
import CtaBanner from './components/uispace/cta-banner.vue'
import FooterColumns from './components/uispace/footer-columns.vue'
import BreathingSphere from './components/uispace-pro/breathing-sphere.vue'
import Aurora from './components/uispace/aurora.vue'
import { faqs, footer, goals, moments, nav, plans, practices, reviews, theme } from './content'
</script>

<template>
  <main data-template="meditation" data-us-scheme="light" :style="theme">
    <div data-slot="template-section"><Navbar :brand="'Still'" :links="nav" :value="'practice'" :cta="'Start breathing'" /></div>
    <div data-slot="template-section" data-backdrop="breathing-sphere">
      <BreathingSphere :speed="0.6" :colors="['oklch(0.5 0.12 150)', 'oklch(0.58 0.1 175)', 'oklch(0.56 0.11 125)']" />
      <HeroCentered :badge="'New: sleep sessions that fade on their own'" :title="'Three minutes is enough'" :subtitle="'Still is meditation without the guilt: short sessions, a calm voice and a sphere that breathes with you. Miss a week; it will be here.'" :primary="'Try a session'" :secondary="'How it works'" />
    </div>
    <div data-slot="template-section"><FeaturesList :heading="'Made for people who think they cannot meditate'" :subheading="'Which is most of us.'" :eyebrow="'The practice'" :items="practices" :button="'Read the architecture'" /></div>
    <div data-slot="template-section"><OnboardingWelcome :product="'Still'" :hint="'We’ll tune examples and templates to fit.'" :interests-question="'What are you building?'" :roles="goals" :interests="moments" /></div>
    <div data-slot="template-section"><TestimonialsGrid :title="'Quietly loved'" :subtitle="'From night shifts, school runs and start-ups.'" :items="reviews" /></div>
    <div data-slot="template-section"><PricingToggle :title="'Free to begin'" :subtitle="'The daily session is free forever.'" :plans="plans" /></div>
    <div data-slot="template-section"><FaqSplit :title="'Gentle questions'" :subtitle="'Write to us any time: hello@still.app'" :items="faqs" /></div>
    <div data-slot="template-section" data-backdrop="aurora">
      <Aurora :speed="0.5" />
      <CtaBanner :title="'Breathe with us tonight'" :subtitle="'Three minutes. No account needed for your first session.'" :primary="'Start now'" :secondary="'Get the app'" />
    </div>
    <div data-slot="template-section"><FooterColumns :brand="'Still'" :tagline="'Three minutes is enough.'" :columns="footer" :legal="'© 2026 Still Practice Ltd.'" /></div>
  </main>
</template>
