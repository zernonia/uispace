// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroBooking } from '@registry/angular/hero-booking'
import { FeaturesAlternating } from '@registry/angular/features-alternating'
import { TestimonialsGrid } from '@registry/angular/testimonials-grid'
import { TeamGrid } from '@registry/angular/team-grid'
import { EventsList } from '@registry/angular/events-list'
import { FaqSplit } from '@registry/angular/faq-split'
import { CtaBanner } from '@registry/angular/cta-banner'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { WaveLines } from '@registry/angular/wave-lines'
import { camps, coaches, faqs, footer, hero, levels, morning, mornings, nav, reviews, themeStyle } from '../template-content/surf-school'

// Surf school: Swell, a surf school in Portugal: a full-width photo you can book from, with the level, the morning and its waves, then the first lesson hour by hour in photos, reviews, coaches, camps, honest answers and a sign-off over drawn waves.
@Component({
  selector: 'demo-surf-school',
  imports: [Navbar, HeroBooking, FeaturesAlternating, TestimonialsGrid, TeamGrid, EventsList, FaqSplit, CtaBanner, FooterNewsletter, WaveLines],
  template: `
    <div data-slot="template-page">
      <main data-template="surf-school" data-us="" data-us-scheme="light" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Swell'" [links]="nav" [value]="'lessons'" [cta]="'Book a lesson'"></us-navbar></div>
        <div data-slot="template-section"><us-hero-booking [heading]="'Stand up on your first morning'" [image]="hero" [choices]="levels" [days]="mornings" [subheading]="'Two hours with a coach who pushes you into the right wave. Board and wetsuit included.'" [alt]="'Three surfers riding the same small green wave'" [ink]="'dark'" [note]="'4.9 from 1,280 first-timers'" [choicesLabel]="'Who’s surfing?'" [daysLabel]="'Which morning in January?'" [currency]="'EUR'" [done]="'{what}, {when}. We’re holding your board.'"></us-hero-booking></div>
        <div data-slot="template-section"><us-features-alternating [items]="morning" [heading]="'Your first morning'"></us-features-alternating></div>
        <div data-slot="template-section"><us-testimonials-grid [title]="'Wet, happy people'" [items]="reviews" [subtitle]="'1,280 of them rated their first lesson. The average is 4.9.'"></us-testimonials-grid></div>
        <div data-slot="template-section"><us-team-grid [title]="'Who’ll be in the water with you'" [members]="coaches" [subtitle]="'The same four faces, all season.'"></us-team-grid></div>
        <div data-slot="template-section"><us-events-list [heading]="'Stay a bit longer'" [events]="camps" [subheading]="'Camps for when one morning wasn’t enough.'" [button]="'Save my place'" [joined]="'Place saved'"></us-events-list></div>
        <div data-slot="template-section"><us-faq-split [title]="'What everyone asks'" [items]="faqs" [subtitle]="'Or call Rita on +351 261 555 018. She likes talking about waves.'"></us-faq-split></div>
        <div data-slot="template-section" data-backdrop="wave-lines">
          <us-wave-lines></us-wave-lines>
          <us-cta-banner [title]="'Saturday looks good. Three places left.'" [subtitle]="'Didn’t stand up? Your next lesson is free.'" [primary]="'Book a lesson'" [secondary]="'Ask a coach'"></us-cta-banner>
        </div>
        <div data-slot="template-section"><us-footer-newsletter [brand]="'Swell'" [columns]="footer" [tagline]="'Surf lessons in Ericeira.'" [note]="'Ericeira, Portugal'" [heading]="'The Friday forecast'" [text]="'Which mornings are good for beginners this week, from a coach who checked.'" [placeholder]="'you@example.com'"></us-footer-newsletter></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly camps = camps
  protected readonly coaches = coaches
  protected readonly faqs = faqs
  protected readonly footer = footer
  protected readonly hero = hero
  protected readonly levels = levels
  protected readonly morning = morning
  protected readonly mornings = mornings
  protected readonly nav = nav
  protected readonly reviews = reviews
  protected readonly themeStyle = themeStyle
}
