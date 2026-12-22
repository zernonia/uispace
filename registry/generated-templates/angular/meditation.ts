import { Component } from '@angular/core'
import { Navbar } from './components/uispace/navbar'
import { HeroCentered } from './components/uispace/hero-centered'
import { FeaturesList } from './components/uispace/features-list'
import { OnboardingWelcome } from './components/uispace/onboarding-welcome'
import { TestimonialsGrid } from './components/uispace/testimonials-grid'
import { PricingToggle } from './components/uispace/pricing-toggle'
import { FaqSplit } from './components/uispace/faq-split'
import { CtaBanner } from './components/uispace/cta-banner'
import { FooterColumns } from './components/uispace/footer-columns'
import { BreathingSphere } from './components/uispace-pro/breathing-sphere'
import { Aurora } from './components/uispace/aurora'
import { faqs, footer, goals, moments, nav, plans, practices, reviews, themeStyle } from './content'

// Meditation app: Still, three-minute meditations: a soft sage page that breathes, with a sphere that rises and settles behind the hero, practices that open as you hover, a welcome flow, reviews, two plans and aurora behind the sign-off.
@Component({
  selector: 'app-meditation',
  imports: [Navbar, HeroCentered, FeaturesList, OnboardingWelcome, TestimonialsGrid, PricingToggle, FaqSplit, CtaBanner, FooterColumns, BreathingSphere, Aurora],
  template: `
    <main data-template="meditation" data-us-scheme="light" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-navbar [brand]="'Still'" [links]="nav" [value]="'practice'" [cta]="'Start breathing'"></us-navbar></div>
      <div data-slot="template-section" data-backdrop="breathing-sphere">
        <us-breathing-sphere [speed]="0.6" [colors]="['oklch(0.5 0.12 150)', 'oklch(0.58 0.1 175)', 'oklch(0.56 0.11 125)']"></us-breathing-sphere>
        <us-hero-centered [badge]="'New: sleep sessions that fade on their own'" [title]="'Three minutes is enough'" [subtitle]="'Still is meditation without the guilt: short sessions, a calm voice and a sphere that breathes with you. Miss a week; it will be here.'" [primary]="'Try a session'" [secondary]="'How it works'"></us-hero-centered>
      </div>
      <div data-slot="template-section"><us-features-list [heading]="'Made for people who think they cannot meditate'" [subheading]="'Which is most of us.'" [eyebrow]="'The practice'" [items]="practices" [button]="'Read the architecture'"></us-features-list></div>
      <div data-slot="template-section"><us-onboarding-welcome [product]="'Still'" [hint]="'We’ll tune examples and templates to fit.'" [interestsQuestion]="'What are you building?'" [roles]="goals" [interests]="moments"></us-onboarding-welcome></div>
      <div data-slot="template-section"><us-testimonials-grid [title]="'Quietly loved'" [subtitle]="'From night shifts, school runs and start-ups.'" [items]="reviews"></us-testimonials-grid></div>
      <div data-slot="template-section"><us-pricing-toggle [title]="'Free to begin'" [subtitle]="'The daily session is free forever.'" [plans]="plans"></us-pricing-toggle></div>
      <div data-slot="template-section"><us-faq-split [title]="'Gentle questions'" [subtitle]="'Write to us any time: hello@still.app'" [items]="faqs"></us-faq-split></div>
      <div data-slot="template-section" data-backdrop="aurora">
        <us-aurora [speed]="0.5"></us-aurora>
        <us-cta-banner [title]="'Breathe with us tonight'" [subtitle]="'Three minutes. No account needed for your first session.'" [primary]="'Start now'" [secondary]="'Get the app'"></us-cta-banner>
      </div>
      <div data-slot="template-section"><us-footer-columns [brand]="'Still'" [tagline]="'Three minutes is enough.'" [columns]="footer" [legal]="'© 2026 Still Practice Ltd.'"></us-footer-columns></div>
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
