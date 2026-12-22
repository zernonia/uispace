// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroRotating } from '@registry/angular/hero-rotating'
import { FeaturesTabs } from '@registry/angular/features-tabs'
import { ResourceLibrary } from '@registry/angular/resource-library'
import { TestimonialsMarquee } from '@registry/angular/testimonials-marquee'
import { PricingToggle } from '@registry/angular/pricing-toggle'
import { FaqSearch } from '@registry/angular/faq-search'
import { CtaBanner } from '@registry/angular/cta-banner'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { JuliaFractal } from '@registry-pro/angular/julia-fractal'
import { Truchet } from '@registry-pro/angular/truchet'
import { courses, faqs, footer, library, nav, plans, voices, words, themeStyle } from '../template-content/coding-school'

// Online school: Fractal School, courses in creative coding: an endlessly morphing Julia set behind a rotating word, courses in tabs, a library, students, plans, searchable answers and a banner on Truchet tiles.
@Component({
  selector: 'demo-coding-school',
  imports: [Navbar, HeroRotating, FeaturesTabs, ResourceLibrary, TestimonialsMarquee, PricingToggle, FaqSearch, CtaBanner, FooterNewsletter, JuliaFractal, Truchet],
  template: `
    <div data-slot="template-page">
      <main data-template="coding-school" data-us-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'fractal.school'" [links]="nav" [value]="'courses'" [cta]="'Enrol'"></us-navbar></div>
        <div data-slot="template-section" data-backdrop="julia-fractal">
          <us-julia-fractal [speed]="0.5"></us-julia-fractal>
          <us-hero-rotating [title]="'Learn to make'" [words]="words" [subtitle]="'Online courses in creative coding, taught by artists who ship. Start with a gradient; finish with a world.'" [secondary]="'Free library'" [primary]="'See the courses'"></us-hero-rotating>
        </div>
        <div data-slot="template-section"><us-features-tabs [title]="'Courses'" [subtitle]="'Pick one or take them all.'" [items]="courses"></us-features-tabs></div>
        <div data-slot="template-section"><us-resource-library [heading]="'Free library'" [subheading]="'Guides, videos and starter repos.'" [resources]="library"></us-resource-library></div>
        <div data-slot="template-section"><us-testimonials-marquee [title]="'Students'" [items]="voices"></us-testimonials-marquee></div>
        <div data-slot="template-section"><us-pricing-toggle [title]="'Start free'" [subtitle]="'Pay when you want the courses.'" [plans]="plans"></us-pricing-toggle></div>
        <div data-slot="template-section"><us-faq-search [title]="'Questions'" [subtitle]="'Search, or ask in Discord.'" [items]="faqs"></us-faq-search></div>
        <div data-slot="template-section" data-backdrop="truchet">
          <us-truchet [speed]="0.5"></us-truchet>
          <us-cta-banner [title]="'Your first shader is ten minutes away'" [subtitle]="'Open the editor; no sign-up needed.'" [primary]="'Start lesson one'" [secondary]="'See the gallery'"></us-cta-banner>
        </div>
        <div data-slot="template-section"><us-footer-newsletter [brand]="'fractal.school'" [tagline]="'Creative coding, taught well.'" [columns]="footer" [note]="'Taught from Berlin'" [heading]="'Get the monthly drop'" [text]="'New components, blocks and the stories behind them. One email a month.'"></us-footer-newsletter></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly courses = courses
  protected readonly faqs = faqs
  protected readonly footer = footer
  protected readonly library = library
  protected readonly nav = nav
  protected readonly plans = plans
  protected readonly voices = voices
  protected readonly words = words
  protected readonly themeStyle = themeStyle
}
