// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroGame } from '@registry/angular/hero-game'
import { FeaturesSteps } from '@registry/angular/features-steps'
import { OnboardingWelcome } from '@registry/angular/onboarding-welcome'
import { ResourceLibrary } from '@registry/angular/resource-library'
import { TestimonialsMarquee } from '@registry/angular/testimonials-marquee'
import { PricingToggle } from '@registry/angular/pricing-toggle'
import { CtaBanner } from '@registry/angular/cta-banner'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { Bubbles } from '@registry/angular/bubbles'
import { VoxelWave } from '@registry/angular/voxel-wave'
import { ages, cheers, footer, how, library, loves, nav, parents, plans, rounds, themeStyle } from '../template-content/kids-learning'

// Kids learning app: Pebble, maths games for curious kids: a bright, rounded page whose hero is the first game, make ten, with bubbles rising behind it; then three steps, a welcome flow for parents, a library, parents’ voices, plans and a banner over bouncing voxels.
@Component({
  selector: 'demo-kids-learning',
  imports: [Navbar, HeroGame, FeaturesSteps, OnboardingWelcome, ResourceLibrary, TestimonialsMarquee, PricingToggle, CtaBanner, FooterNewsletter, Bubbles, VoxelWave],
  template: `
    <div data-slot="template-page">
      <main data-template="kids-learning" data-us="" data-us-scheme="light" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Pebble'" [links]="nav" [value]="'games'" [cta]="'Play free'"></us-navbar></div>
        <div data-slot="template-section" data-backdrop="bubbles">
          <us-bubbles></us-bubbles>
          <us-hero-game [heading]="'Maths that feels like playing'" [rounds]="rounds" [subheading]="'Ten-minute games for ages 4 to 11 that adjust to your child. Try this one.'" [primary]="'Play free'" [note]="'No ads. No streaks. No shouting.'" [cheers]="cheers"></us-hero-game>
        </div>
        <div data-slot="template-section"><us-features-steps [title]="'How Pebble works'" [items]="how" [subtitle]="'Ten minutes a day is plenty.'"></us-features-steps></div>
        <div data-slot="template-section"><us-onboarding-welcome [roles]="ages" [interests]="loves" [product]="'Pebble'" [question]="'How old is your child?'" [hint]="'We start with games that fit, and adjust as they play.'" [interestsQuestion]="'What do they love?'"></us-onboarding-welcome></div>
        <div data-slot="template-section"><us-resource-library [heading]="'For grown-ups'" [resources]="library" [subheading]="'Guides, songs and printables to play away from the screen.'"></us-resource-library></div>
        <div data-slot="template-section"><us-testimonials-marquee [title]="'Parents say'" [items]="parents"></us-testimonials-marquee></div>
        <div data-slot="template-section"><us-pricing-toggle [title]="'Free to play'" [plans]="plans" [subtitle]="'Five games free forever. Family unlocks the rest.'"></us-pricing-toggle></div>
        <div data-slot="template-section" data-backdrop="voxel-wave">
          <us-voxel-wave [speed]="0.7"></us-voxel-wave>
          <us-cta-banner [title]="'Their first game is ready'" [subtitle]="'No sign-up needed to try.'" [primary]="'Play free'"></us-cta-banner>
        </div>
        <div data-slot="template-section"><us-footer-newsletter [brand]="'Pebble'" [columns]="footer" [tagline]="'Maths that feels like playing.'" [note]="'Made in Dublin'" [heading]="'A new game every month'" [text]="'Plus one idea to play at the kitchen table. For grown-ups, once a month.'" [placeholder]="'you@example.com'"></us-footer-newsletter></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly ages = ages
  protected readonly cheers = cheers
  protected readonly footer = footer
  protected readonly how = how
  protected readonly library = library
  protected readonly loves = loves
  protected readonly nav = nav
  protected readonly parents = parents
  protected readonly plans = plans
  protected readonly rounds = rounds
  protected readonly themeStyle = themeStyle
}
