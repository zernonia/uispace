// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroCentered } from '@registry/angular/hero-centered'
import { FeaturesSteps } from '@registry/angular/features-steps'
import { EventsList } from '@registry/angular/events-list'
import { TeamGrid } from '@registry/angular/team-grid'
import { TestimonialsGrid } from '@registry/angular/testimonials-grid'
import { PricingToggle } from '@registry/angular/pricing-toggle'
import { CtaBanner } from '@registry/angular/cta-banner'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { WaveLines } from '@registry/angular/wave-lines'
import { SandDunes } from '@registry/angular/sand-dunes'
import { coaches, footer, how, lessons, nav, plans, reviews, themeStyle } from '../template-content/surf-school'

// Surf school: Swell, a surf school in Portugal: a bright sea-blue page with drawn wave lines behind the hero, three steps to standing up, lessons with places left, coaches, reviews, prices and a sign-off over moving dunes.
@Component({
  selector: 'demo-surf-school',
  imports: [Navbar, HeroCentered, FeaturesSteps, EventsList, TeamGrid, TestimonialsGrid, PricingToggle, CtaBanner, FooterNewsletter, WaveLines, SandDunes],
  template: `
    <div data-slot="template-page">
      <main data-template="surf-school" data-us-scheme="light" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Swell'" [links]="nav" [value]="'lessons'" [cta]="'Book a lesson'"></us-navbar></div>
        <div data-slot="template-section" data-backdrop="wave-lines">
          <us-wave-lines></us-wave-lines>
          <us-hero-centered [badge]="'Winter swell, warm wetsuits'" [title]="'Stand up on your first morning'" [subtitle]="'Small groups, patient coaches and the friendliest beach break in Ericeira. Most people catch a wave in their first two hours.'" [primary]="'Book a lesson'" [secondary]="'See the forecast'"></us-hero-centered>
        </div>
        <div data-slot="template-section"><us-features-steps [title]="'From sand to green wave'" [subtitle]="'Three steps, usually three days.'" [items]="how"></us-features-steps></div>
        <div data-slot="template-section"><us-events-list [heading]="'Lessons and camps'" [subheading]="'Six people per coach, never more.'" [events]="lessons"></us-events-list></div>
        <div data-slot="template-section"><us-team-grid [title]="'Your coaches'" [subtitle]="'Locals, lifeguards and very good at pushing.'" [members]="coaches"></us-team-grid></div>
        <div data-slot="template-section"><us-testimonials-grid [title]="'Wet, happy people'" [subtitle]="'From first-timers to members.'" [items]="reviews"></us-testimonials-grid></div>
        <div data-slot="template-section"><us-pricing-toggle [title]="'Prices'" [subtitle]="'Board, wetsuit and photos included.'" [plans]="plans" [yearly]="false"></us-pricing-toggle></div>
        <div data-slot="template-section" data-backdrop="sand-dunes">
          <us-sand-dunes [speed]="0.6"></us-sand-dunes>
          <us-cta-banner [title]="'The waves are good this week'" [subtitle]="'Book by Thursday and we hold a board in your size.'" [primary]="'Book a lesson'" [secondary]="'Ask a coach'"></us-cta-banner>
        </div>
        <div data-slot="template-section"><us-footer-newsletter [brand]="'Swell'" [tagline]="'Surf lessons in Ericeira.'" [columns]="footer" [note]="'Ericeira, Portugal'" [heading]="'The Friday forecast'" [text]="'Which mornings are good for beginners this week, from a coach who checked.'" [placeholder]="'you@example.com'"></us-footer-newsletter></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly coaches = coaches
  protected readonly footer = footer
  protected readonly how = how
  protected readonly lessons = lessons
  protected readonly nav = nav
  protected readonly plans = plans
  protected readonly reviews = reviews
  protected readonly themeStyle = themeStyle
}
