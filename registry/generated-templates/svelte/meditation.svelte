<script lang="ts">
  // Meditation app: Still, three-minute meditations: a soft sage page that breathes, with a sphere that rises and settles behind the hero, practices that open as you hover, a welcome flow, reviews, two plans and aurora behind the sign-off.
  import Navbar from './components/uiverse/navbar.svelte'
  import HeroCentered from './components/uiverse/hero-centered.svelte'
  import FeaturesList from './components/uiverse/features-list.svelte'
  import OnboardingWelcome from './components/uiverse/onboarding-welcome.svelte'
  import TestimonialsGrid from './components/uiverse/testimonials-grid.svelte'
  import PricingToggle from './components/uiverse/pricing-toggle.svelte'
  import FaqSplit from './components/uiverse/faq-split.svelte'
  import CtaBanner from './components/uiverse/cta-banner.svelte'
  import FooterColumns from './components/uiverse/footer-columns.svelte'
  import BreathingSphere from './components/uiverse-pro/breathing-sphere.svelte'
  import Aurora from './components/uiverse-pro/aurora.svelte'
  import { faqs, footer, goals, moments, nav, plans, practices, reviews, themeStyle } from './content'
</script>

<main data-template="meditation" data-uv-scheme="light" style={themeStyle}>
  <div data-slot="template-section"><Navbar brand={'Still'} links={nav} value={'practice'} cta={'Start breathing'} /></div>
  <div data-slot="template-section" data-backdrop="breathing-sphere">
    <BreathingSphere speed={0.6} colors={['oklch(0.5 0.12 150)', 'oklch(0.58 0.1 175)', 'oklch(0.56 0.11 125)']} />
    <HeroCentered badge={'New: sleep sessions that fade on their own'} title={'Three minutes is enough'} subtitle={'Still is meditation without the guilt: short sessions, a calm voice and a sphere that breathes with you. Miss a week; it will be here.'} primary={'Try a session'} secondary={'How it works'} />
  </div>
  <div data-slot="template-section"><FeaturesList heading={'Made for people who think they cannot meditate'} subheading={'Which is most of us.'} eyebrow={'The practice'} items={practices} button={'Read the architecture'} /></div>
  <div data-slot="template-section"><OnboardingWelcome product={'Still'} roles={goals} interests={moments} /></div>
  <div data-slot="template-section"><TestimonialsGrid title={'Quietly loved'} subtitle={'From night shifts, school runs and start-ups.'} items={reviews} /></div>
  <div data-slot="template-section"><PricingToggle title={'Free to begin'} subtitle={'The daily session is free forever.'} plans={plans} /></div>
  <div data-slot="template-section"><FaqSplit title={'Gentle questions'} subtitle={'Write to us any time: hello@still.app'} items={faqs} /></div>
  <div data-slot="template-section" data-backdrop="aurora">
    <Aurora speed={0.5} />
    <CtaBanner title={'Breathe with us tonight'} subtitle={'Three minutes. No account needed for your first session.'} primary={'Start now'} secondary={'Get the app'} />
  </div>
  <div data-slot="template-section"><FooterColumns brand={'Still'} tagline={'Three minutes is enough.'} columns={footer} legal={'© 2026 Still Practice Ltd.'} /></div>
</main>
