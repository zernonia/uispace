import { Component } from '@angular/core'
import { Navbar } from './components/uiverse/navbar'
import { HeroRotating } from './components/uiverse/hero-rotating'
import { FeaturesTabs } from './components/uiverse/features-tabs'
import { ResourceLibrary } from './components/uiverse/resource-library'
import { TestimonialsMarquee } from './components/uiverse/testimonials-marquee'
import { PricingToggle } from './components/uiverse/pricing-toggle'
import { FaqSearch } from './components/uiverse/faq-search'
import { CtaBanner } from './components/uiverse/cta-banner'
import { FooterNewsletter } from './components/uiverse/footer-newsletter'
import { JuliaFractal } from './components/uiverse-pro/julia-fractal'
import { Truchet } from './components/uiverse-pro/truchet'
import { courses, faqs, footer, library, nav, plans, voices, words, themeStyle } from './content'

// Online school: Fractal School, courses in creative coding: an endlessly morphing Julia set behind a rotating word, courses in tabs, a library, students, plans, searchable answers and a banner on Truchet tiles.
@Component({
  selector: 'app-coding-school',
  imports: [Navbar, HeroRotating, FeaturesTabs, ResourceLibrary, TestimonialsMarquee, PricingToggle, FaqSearch, CtaBanner, FooterNewsletter, JuliaFractal, Truchet],
  template: `
    <main data-template="coding-school" data-uv-scheme="dark" [attr.style]="themeStyle">
      <div data-slot="template-section"><uv-navbar [brand]="'fractal.school'" [links]="nav" [value]="'courses'" [cta]="'Enrol'"></uv-navbar></div>
      <div data-slot="template-section" data-backdrop="julia-fractal">
        <uv-julia-fractal [speed]="0.5"></uv-julia-fractal>
        <uv-hero-rotating [title]="'Learn to make'" [words]="words" [subtitle]="'Online courses in creative coding, taught by artists who ship. Start with a gradient; finish with a world.'" [secondary]="'Free library'" [primary]="'See the courses'"></uv-hero-rotating>
      </div>
      <div data-slot="template-section"><uv-features-tabs [title]="'Courses'" [subtitle]="'Pick one or take them all.'" [items]="courses"></uv-features-tabs></div>
      <div data-slot="template-section"><uv-resource-library [heading]="'Free library'" [subheading]="'Guides, videos and starter repos.'" [resources]="library"></uv-resource-library></div>
      <div data-slot="template-section"><uv-testimonials-marquee [title]="'Students'" [items]="voices"></uv-testimonials-marquee></div>
      <div data-slot="template-section"><uv-pricing-toggle [title]="'Start free'" [subtitle]="'Pay when you want the courses.'" [plans]="plans"></uv-pricing-toggle></div>
      <div data-slot="template-section"><uv-faq-search [title]="'Questions'" [subtitle]="'Search, or ask in Discord.'" [items]="faqs"></uv-faq-search></div>
      <div data-slot="template-section" data-backdrop="truchet">
        <uv-truchet [speed]="0.5"></uv-truchet>
        <uv-cta-banner [title]="'Your first shader is ten minutes away'" [subtitle]="'Open the editor; no sign-up needed.'" [primary]="'Start lesson one'" [secondary]="'See the gallery'"></uv-cta-banner>
      </div>
      <div data-slot="template-section"><uv-footer-newsletter [brand]="'fractal.school'" [tagline]="'Creative coding, taught well.'" [columns]="footer" [note]="'Taught from Berlin'"></uv-footer-newsletter></div>
    </main>
  `,
})
export class CodingSchoolPage {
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
