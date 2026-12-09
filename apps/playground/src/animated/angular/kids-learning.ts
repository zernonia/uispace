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
import { Bubbles } from '@registry-pro/angular/bubbles'
import { VoxelWave } from '@registry-pro/angular/voxel-wave'
import { ages, footer, how, library, loves, nav, parents, plans, themeStyle } from '../template-content/kids-learning'

// Kids learning app: Pebble, maths games for curious kids: a bright, rounded page with bubbles rising behind the hero, three steps, a welcome flow for parents, a resource library, parents’ voices, plans and a banner over bouncing voxels.
@Component({
  selector: 'demo-kids-learning',
  imports: [Navbar, HeroCentered, FeaturesSteps, OnboardingWelcome, ResourceLibrary, TestimonialsMarquee, PricingToggle, CtaBanner, FooterNewsletter, Bubbles, VoxelWave],
  template: `
    <div data-slot="template-page">
      <main data-template="kids-learning" data-uv-scheme="light" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar [brand]="'Pebble'" [links]="nav" [value]="'games'" [cta]="'Play free'"></uv-navbar></div>
        <div data-slot="template-section" data-backdrop="bubbles">
          <uv-bubbles></uv-bubbles>
          <uv-hero-centered [badge]="'No ads. No streaks. No shouting.'" [title]="'Maths that feels like playing'" [subtitle]="'Ten-minute games about numbers, shapes and patterns for ages 4 to 11, that adjust to your child as they play.'" [primary]="'Play free'" [secondary]="'For schools'"></uv-hero-centered>
        </div>
        <div data-slot="template-section"><uv-features-steps [title]="'How Pebble works'" [subtitle]="'Ten minutes a day is plenty.'" [items]="how"></uv-features-steps></div>
        <div data-slot="template-section"><uv-onboarding-welcome [product]="'Pebble'" [roles]="ages" [interests]="loves"></uv-onboarding-welcome></div>
        <div data-slot="template-section"><uv-resource-library [heading]="'For grown-ups'" [subheading]="'Guides, songs and printables to play away from the screen.'" [resources]="library"></uv-resource-library></div>
        <div data-slot="template-section"><uv-testimonials-marquee [title]="'Parents say'" [items]="parents"></uv-testimonials-marquee></div>
        <div data-slot="template-section"><uv-pricing-toggle [title]="'Free to play'" [subtitle]="'Five games free forever. Family unlocks the rest.'" [plans]="plans"></uv-pricing-toggle></div>
        <div data-slot="template-section" data-backdrop="voxel-wave">
          <uv-voxel-wave [speed]="0.7"></uv-voxel-wave>
          <uv-cta-banner [title]="'Their first game is ready'" [subtitle]="'No sign-up needed to try.'" [primary]="'Play now'" [secondary]="'Get the app'"></uv-cta-banner>
        </div>
        <div data-slot="template-section"><uv-footer-newsletter [brand]="'Pebble'" [tagline]="'Maths that feels like playing.'" [columns]="footer" [note]="'Made in Dublin'"></uv-footer-newsletter></div>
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
