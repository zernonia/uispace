import { Component } from '@angular/core'
import { Navbar } from './components/uiverse/navbar'
import { HeroCentered } from './components/uiverse/hero-centered'
import { FeaturesList } from './components/uiverse/features-list'
import { OnboardingWelcome } from './components/uiverse/onboarding-welcome'
import { TestimonialsGrid } from './components/uiverse/testimonials-grid'
import { PricingToggle } from './components/uiverse/pricing-toggle'
import { FaqSplit } from './components/uiverse/faq-split'
import { CtaBanner } from './components/uiverse/cta-banner'
import { FooterColumns } from './components/uiverse/footer-columns'
import { BreathingSphere } from './components/uiverse-pro/breathing-sphere'
import { Aurora } from './components/uiverse-pro/aurora'
import { faqs, footer, goals, moments, nav, plans, practices, reviews, themeStyle } from './content'

// Meditation app: Still, three-minute meditations: a soft sage page that breathes, with a sphere that rises and settles behind the hero, practices that open as you hover, a welcome flow, reviews, two plans and aurora behind the sign-off.
@Component({
  selector: 'app-meditation',
  imports: [Navbar, HeroCentered, FeaturesList, OnboardingWelcome, TestimonialsGrid, PricingToggle, FaqSplit, CtaBanner, FooterColumns, BreathingSphere, Aurora],
  template: `
    <main data-template="meditation" data-uv-scheme="light" [attr.style]="themeStyle">
      <div data-slot="template-section"><uv-navbar [brand]="'Still'" [links]="nav" [value]="'practice'" [cta]="'Start breathing'"></uv-navbar></div>
      <div data-slot="template-section" data-backdrop="breathing-sphere">
        <uv-breathing-sphere [speed]="0.6" [colors]="['oklch(0.5 0.12 150)', 'oklch(0.58 0.1 175)', 'oklch(0.56 0.11 125)']"></uv-breathing-sphere>
        <uv-hero-centered [badge]="'New: sleep sessions that fade on their own'" [title]="'Three minutes is enough'" [subtitle]="'Still is meditation without the guilt: short sessions, a calm voice and a sphere that breathes with you. Miss a week; it will be here.'" [primary]="'Try a session'" [secondary]="'How it works'"></uv-hero-centered>
      </div>
      <div data-slot="template-section"><uv-features-list [heading]="'Made for people who think they cannot meditate'" [subheading]="'Which is most of us.'" [eyebrow]="'The practice'" [items]="practices" [button]="'Read the architecture'"></uv-features-list></div>
      <div data-slot="template-section"><uv-onboarding-welcome [product]="'Still'" [roles]="goals" [interests]="moments"></uv-onboarding-welcome></div>
      <div data-slot="template-section"><uv-testimonials-grid [title]="'Quietly loved'" [subtitle]="'From night shifts, school runs and start-ups.'" [items]="reviews"></uv-testimonials-grid></div>
      <div data-slot="template-section"><uv-pricing-toggle [title]="'Free to begin'" [subtitle]="'The daily session is free forever.'" [plans]="plans"></uv-pricing-toggle></div>
      <div data-slot="template-section"><uv-faq-split [title]="'Gentle questions'" [subtitle]="'Write to us any time: hello@still.app'" [items]="faqs"></uv-faq-split></div>
      <div data-slot="template-section" data-backdrop="aurora">
        <uv-aurora [speed]="0.5"></uv-aurora>
        <uv-cta-banner [title]="'Breathe with us tonight'" [subtitle]="'Three minutes. No account needed for your first session.'" [primary]="'Start now'" [secondary]="'Get the app'"></uv-cta-banner>
      </div>
      <div data-slot="template-section"><uv-footer-columns [brand]="'Still'" [tagline]="'Three minutes is enough.'" [columns]="footer" [legal]="'© 2026 Still Practice Ltd.'"></uv-footer-columns></div>
    </main>
  `,
})
export class MeditationPage {
  protected readonly faqs = faqs
  protected readonly footer = footer
  protected readonly goals = goals
  protected readonly moments = moments
  protected readonly nav = nav
  protected readonly plans = plans
  protected readonly practices = practices
  protected readonly reviews = reviews
  protected readonly themeStyle = themeStyle
}
