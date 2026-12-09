import { Component } from '@angular/core'
import { Navbar } from './components/uiverse/navbar'
import { HeroRotating } from './components/uiverse/hero-rotating'
import { ProductGrid } from './components/uiverse/product-grid'
import { PodcastEpisodes } from './components/uiverse/podcast-episodes'
import { EventsList } from './components/uiverse/events-list'
import { CtaBanner } from './components/uiverse/cta-banner'
import { TestimonialsMarquee } from './components/uiverse/testimonials-marquee'
import { FooterNewsletter } from './components/uiverse/footer-newsletter'
import { DitherGradient } from './components/uiverse-pro/dither-gradient'
import { VinylPlayer } from './components/uiverse-pro/vinyl-player'
import { footer, gigs, nav, records, sessions, voices, words, themeStyle } from './content'

// Record store: Groove, an independent record shop: a dithered gradient behind a rotating genre, the new arrivals, Sunday listening sessions, in-store gigs, a banner with a record spinning behind it and the regulars.
@Component({
  selector: 'app-record-store',
  imports: [Navbar, HeroRotating, ProductGrid, PodcastEpisodes, EventsList, CtaBanner, TestimonialsMarquee, FooterNewsletter, DitherGradient, VinylPlayer],
  template: `
    <main data-template="record-store" data-uv-scheme="dark" [attr.style]="themeStyle">
      <div data-slot="template-section"><uv-navbar [brand]="'Groove'" [links]="nav" [value]="'records'" [cta]="'Sell us records'"></uv-navbar></div>
      <div data-slot="template-section" data-backdrop="dither-gradient">
        <uv-dither-gradient [speed]="0.5"></uv-dither-gradient>
        <uv-hero-rotating [title]="'Thirty thousand records of'" [words]="words" [subtitle]="'An independent record shop in Leeds since 1994: new and second-hand vinyl, staff picks and gigs in the back room.'" [secondary]="'This week’s gig'" [primary]="'Shop new arrivals'"></uv-hero-rotating>
      </div>
      <div data-slot="template-section"><uv-product-grid [heading]="'New in this week'" [subheading]="'Picked by the people behind the counter.'" [items]="records" [currency]="'GBP'"></uv-product-grid></div>
      <div data-slot="template-section"><uv-podcast-episodes [show]="'Sunday sessions'" [heading]="'From the back room'" [episodes]="sessions"></uv-podcast-episodes></div>
      <div data-slot="template-section"><uv-events-list [heading]="'In-store'" [subheading]="'Gigs, fairs and a listening club.'" [events]="gigs"></uv-events-list></div>
      <div data-slot="template-section" data-backdrop="vinyl-player">
        <uv-vinyl-player [speed]="0.6"></uv-vinyl-player>
        <uv-cta-banner [title]="'Drop the needle'" [subtitle]="'Bring a stack of records you are done with; leave with credit and something new.'" [primary]="'Sell us records'" [secondary]="'Opening hours'"></uv-cta-banner>
      </div>
      <div data-slot="template-section"><uv-testimonials-marquee [title]="'Regulars'" [items]="voices"></uv-testimonials-marquee></div>
      <div data-slot="template-section"><uv-footer-newsletter [brand]="'Groove'" [tagline]="'Records since 1994.'" [columns]="footer" [note]="'Call Lane, Leeds'"></uv-footer-newsletter></div>
    </main>
  `,
})
export class RecordStorePage {
  protected readonly footer = footer
  protected readonly gigs = gigs
  protected readonly nav = nav
  protected readonly records = records
  protected readonly sessions = sessions
  protected readonly voices = voices
  protected readonly words = words
  protected readonly themeStyle = themeStyle
}
