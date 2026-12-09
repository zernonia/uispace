import { Component } from '@angular/core'
import { Navbar } from './components/uiverse/navbar'
import { HeroCentered } from './components/uiverse/hero-centered'
import { StatsCounters } from './components/uiverse/stats-counters'
import { FeaturesSteps } from './components/uiverse/features-steps'
import { EventsList } from './components/uiverse/events-list'
import { TestimonialsGrid } from './components/uiverse/testimonials-grid'
import { FaqSplit } from './components/uiverse/faq-split'
import { FooterNewsletter } from './components/uiverse/footer-newsletter'
import { Tornado } from './components/uiverse-pro/tornado'
import { faqs, footer, how, nav, numbers, reviews, tours, themeStyle } from './content'

// Adventure tours: Stormfront, storm-chasing tours on the Great Plains: a tornado twisting behind the hero, numbers, how a day goes, dates with seats left, guests’ words and honest answers.
@Component({
  selector: 'app-storm-tours',
  imports: [Navbar, HeroCentered, StatsCounters, FeaturesSteps, EventsList, TestimonialsGrid, FaqSplit, FooterNewsletter, Tornado],
  template: `
    <main data-template="storm-tours" data-uv-scheme="dark" [attr.style]="themeStyle">
      <div data-slot="template-section"><uv-navbar [brand]="'Stormfront'" [links]="nav" [value]="'tours'" [cta]="'Book a seat'"></uv-navbar></div>
      <div data-slot="template-section" data-backdrop="tornado">
        <uv-tornado [speed]="0.6"></uv-tornado>
        <uv-hero-centered [badge]="'2027 season: May 8 – July 2'" [title]="'Chase the biggest weather on Earth'" [subtitle]="'Seven to ten days on the Great Plains with meteorologists who have seen 214 tornadoes, from a safe and very good view.'" [primary]="'See the tours'" [secondary]="'How we stay safe'"></uv-hero-centered>
      </div>
      <div data-slot="template-section"><uv-stats-counters [heading]="'Sixteen seasons'" [subtitle]="'Counted carefully, chased carefully.'" [items]="numbers"></uv-stats-counters></div>
      <div data-slot="template-section"><uv-features-steps [title]="'A day on tour'" [subtitle]="'Forecast, drive, watch, repeat.'" [items]="how"></uv-features-steps></div>
      <div data-slot="template-section"><uv-events-list [heading]="'2027 tours'" [subheading]="'Eight guests per van, two guides.'" [events]="tours"></uv-events-list></div>
      <div data-slot="template-section"><uv-testimonials-grid [title]="'From the van'" [subtitle]="'Guests, in their own words.'" [items]="reviews"></uv-testimonials-grid></div>
      <div data-slot="template-section"><uv-faq-split [title]="'The honest answers'" [subtitle]="'Or call us: we love talking about weather.'" [items]="faqs"></uv-faq-split></div>
      <div data-slot="template-section"><uv-footer-newsletter [brand]="'Stormfront'" [tagline]="'Storm-chasing tours since 2011.'" [columns]="footer" [note]="'Norman, Oklahoma'"></uv-footer-newsletter></div>
    </main>
  `,
})
export class StormToursPage {
  protected readonly faqs = faqs
  protected readonly footer = footer
  protected readonly how = how
  protected readonly nav = nav
  protected readonly numbers = numbers
  protected readonly reviews = reviews
  protected readonly tours = tours
  protected readonly themeStyle = themeStyle
}
