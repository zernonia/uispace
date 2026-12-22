// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroCentered } from '@registry/angular/hero-centered'
import { FeaturesSteps } from '@registry/angular/features-steps'
import { OnboardingWelcome } from '@registry/angular/onboarding-welcome'
import { ResourceLibrary } from '@registry/angular/resource-library'
import { TestimonialsMarquee } from '@registry/angular/testimonials-marquee'
import { PricingToggle } from '@registry/angular/pricing-toggle'
import { CtaBanner } from '@registry/angular/cta-banner'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { Bubbles } from '@registry/angular/bubbles'
import { VoxelWave } from '@registry/angular/voxel-wave'
import { ages, footer, how, library, loves, nav, parents, plans, themeStyle } from '../template-content/kids-learning'

// Kids learning app: Pebble, maths games for curious kids: a bright, rounded page with bubbles rising behind the hero, three steps, a welcome flow for parents, a resource library, parents’ voices, plans and a banner over bouncing voxels.
@Component({
  selector: 'demo-kids-learning',
  imports: [Navbar, HeroCentered, FeaturesSteps, OnboardingWelcome, ResourceLibrary, TestimonialsMarquee, PricingToggle, CtaBanner, FooterNewsletter, Bubbles, VoxelWave],
  template: `
    <div data-slot="template-page">
      <main data-template="kids-learning" data-us-scheme="light" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Pebble'" [links]="nav" [value]="'games'" [cta]="'Play free'"></us-navbar></div>
        <div data-slot="template-section" data-backdrop="bubbles">
          <us-bubbles></us-bubbles>
          <us-hero-centered [badge]="'No ads. No streaks. No shouting.'" [title]="'Maths that feels like playing'" [subtitle]="'Ten-minute games about numbers, shapes and patterns for ages 4 to 11, that adjust to your child as they play.'" [primary]="'Play free'" [secondary]="'For schools'"></us-hero-centered>
        </div>
        <div data-slot="template-section"><us-features-steps [title]="'How Pebble works'" [subtitle]="'Ten minutes a day is plenty.'" [items]="how"></us-features-steps></div>
        <div data-slot="template-section"><us-onboarding-welcome [product]="'Pebble'" [hint]="'We start with games that fit, and adjust as they play.'" [interestsQuestion]="'What do they love?'" [roles]="ages" [interests]="loves" [question]="'How old is your child?'"></us-onboarding-welcome></div>
        <div data-slot="template-section"><us-resource-library [heading]="'For grown-ups'" [subheading]="'Guides, songs and printables to play away from the screen.'" [resources]="library"></us-resource-library></div>
        <div data-slot="template-section"><us-testimonials-marquee [title]="'Parents say'" [items]="parents"></us-testimonials-marquee></div>
        <div data-slot="template-section"><us-pricing-toggle [title]="'Free to play'" [subtitle]="'Five games free forever. Family unlocks the rest.'" [plans]="plans"></us-pricing-toggle></div>
        <div data-slot="template-section" data-backdrop="voxel-wave">
          <us-voxel-wave [speed]="0.7"></us-voxel-wave>
          <us-cta-banner [title]="'Their first game is ready'" [subtitle]="'No sign-up needed to try.'" [primary]="'Play now'" [secondary]="'Get the app'"></us-cta-banner>
        </div>
        <div data-slot="template-section"><us-footer-newsletter [brand]="'Pebble'" [tagline]="'Maths that feels like playing.'" [columns]="footer" [note]="'Made in Dublin'" [heading]="'A new game every month'" [text]="'Plus one idea to play at the kitchen table. For grown-ups, once a month.'" [placeholder]="'you@example.com'"></us-footer-newsletter></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly ages = ages
  protected readonly footer = footer
  protected readonly how = how
  protected readonly library = library
  protected readonly loves = loves
  protected readonly nav = nav
  protected readonly parents = parents
  protected readonly plans = plans
  protected readonly themeStyle = themeStyle
}
