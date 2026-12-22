// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroCentered } from '@registry/angular/hero-centered'
import { StatsCounters } from '@registry/angular/stats-counters'
import { FeaturesSteps } from '@registry/angular/features-steps'
import { EventsList } from '@registry/angular/events-list'
import { TestimonialsGrid } from '@registry/angular/testimonials-grid'
import { FaqSplit } from '@registry/angular/faq-split'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { Tornado } from '@registry-pro/angular/tornado'
import { faqs, footer, how, nav, numbers, reviews, tours, themeStyle } from '../template-content/storm-tours'

// Adventure tours: Stormfront, storm-chasing tours on the Great Plains: a tornado twisting behind the hero, numbers, how a day goes, dates with seats left, guests’ words and honest answers.
@Component({
  selector: 'demo-storm-tours',
  imports: [Navbar, HeroCentered, StatsCounters, FeaturesSteps, EventsList, TestimonialsGrid, FaqSplit, FooterNewsletter, Tornado],
  template: `
    <div data-slot="template-page">
      <main data-template="storm-tours" data-us-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Stormfront'" [links]="nav" [value]="'tours'" [cta]="'Book a seat'"></us-navbar></div>
        <div data-slot="template-section" data-backdrop="tornado">
          <us-tornado [speed]="0.6"></us-tornado>
          <us-hero-centered [badge]="'2027 season: May 8 – July 2'" [title]="'Chase the biggest weather on Earth'" [subtitle]="'Seven to ten days on the Great Plains with meteorologists who have seen 214 tornadoes, from a safe and very good view.'" [primary]="'See the tours'" [secondary]="'How we stay safe'"></us-hero-centered>
        </div>
        <div data-slot="template-section"><us-stats-counters [heading]="'Sixteen seasons'" [subtitle]="'Counted carefully, chased carefully.'" [items]="numbers"></us-stats-counters></div>
        <div data-slot="template-section"><us-features-steps [title]="'A day on tour'" [subtitle]="'Forecast, drive, watch, repeat.'" [items]="how"></us-features-steps></div>
        <div data-slot="template-section"><us-events-list [heading]="'2027 tours'" [subheading]="'Eight guests per van, two guides.'" [events]="tours"></us-events-list></div>
        <div data-slot="template-section"><us-testimonials-grid [title]="'From the van'" [subtitle]="'Guests, in their own words.'" [items]="reviews"></us-testimonials-grid></div>
        <div data-slot="template-section"><us-faq-split [title]="'The honest answers'" [subtitle]="'Or call us: we love talking about weather.'" [items]="faqs"></us-faq-split></div>
        <div data-slot="template-section"><us-footer-newsletter [brand]="'Stormfront'" [tagline]="'Storm-chasing tours since 2011.'" [columns]="footer" [note]="'Norman, Oklahoma'" [heading]="'Get the monthly drop'" [text]="'New components, blocks and the stories behind them. One email a month.'"></us-footer-newsletter></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly faqs = faqs
  protected readonly footer = footer
  protected readonly how = how
  protected readonly nav = nav
  protected readonly numbers = numbers
  protected readonly reviews = reviews
  protected readonly tours = tours
  protected readonly themeStyle = themeStyle
}
