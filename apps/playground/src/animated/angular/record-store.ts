// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroRotating } from '@registry/angular/hero-rotating'
import { ProductGrid } from '@registry/angular/product-grid'
import { PodcastEpisodes } from '@registry/angular/podcast-episodes'
import { EventsList } from '@registry/angular/events-list'
import { CtaBanner } from '@registry/angular/cta-banner'
import { TestimonialsMarquee } from '@registry/angular/testimonials-marquee'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { DitherGradient } from '@registry-pro/angular/dither-gradient'
import { VinylPlayer } from '@registry-pro/angular/vinyl-player'
import { footer, gigs, nav, records, sessions, voices, words, themeStyle } from '../template-content/record-store'

// Record store: Groove, an independent record shop: a dithered gradient behind a rotating genre, the new arrivals, Sunday listening sessions, in-store gigs, a banner with a record spinning behind it and the regulars.
@Component({
  selector: 'demo-record-store',
  imports: [Navbar, HeroRotating, ProductGrid, PodcastEpisodes, EventsList, CtaBanner, TestimonialsMarquee, FooterNewsletter, DitherGradient, VinylPlayer],
  template: `
    <div data-slot="template-page">
      <main data-template="record-store" data-us-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Groove'" [links]="nav" [value]="'records'" [cta]="'Sell us records'"></us-navbar></div>
        <div data-slot="template-section" data-backdrop="dither-gradient">
          <us-dither-gradient [speed]="0.5"></us-dither-gradient>
          <us-hero-rotating [title]="'Thirty thousand records of'" [words]="words" [subtitle]="'An independent record shop in Leeds since 1994: new and second-hand vinyl, staff picks and gigs in the back room.'" [secondary]="'This week’s gig'" [primary]="'Shop new arrivals'"></us-hero-rotating>
        </div>
        <div data-slot="template-section"><us-product-grid [heading]="'New in this week'" [subheading]="'Picked by the people behind the counter.'" [items]="records" [currency]="'GBP'"></us-product-grid></div>
        <div data-slot="template-section"><us-podcast-episodes [show]="'Sunday sessions'" [heading]="'From the back room'" [episodes]="sessions"></us-podcast-episodes></div>
        <div data-slot="template-section"><us-events-list [heading]="'In-store'" [subheading]="'Gigs, fairs and a listening club.'" [events]="gigs"></us-events-list></div>
        <div data-slot="template-section" data-backdrop="vinyl-player">
          <us-vinyl-player [speed]="0.6"></us-vinyl-player>
          <us-cta-banner [title]="'Drop the needle'" [subtitle]="'Bring a stack of records you are done with; leave with credit and something new.'" [primary]="'Sell us records'" [secondary]="'Opening hours'"></us-cta-banner>
        </div>
        <div data-slot="template-section"><us-testimonials-marquee [title]="'Regulars'" [items]="voices"></us-testimonials-marquee></div>
        <div data-slot="template-section"><us-footer-newsletter [brand]="'Groove'" [tagline]="'Records since 1994.'" [columns]="footer" [note]="'Call Lane, Leeds'" [heading]="'Get the monthly drop'" [text]="'New components, blocks and the stories behind them. One email a month.'"></us-footer-newsletter></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly footer = footer
  protected readonly gigs = gigs
  protected readonly nav = nav
  protected readonly records = records
  protected readonly sessions = sessions
  protected readonly voices = voices
  protected readonly words = words
  protected readonly themeStyle = themeStyle
}
