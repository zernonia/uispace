// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroSearch } from '@registry/angular/hero-search'
import { FeaturesCompare } from '@registry/angular/features-compare'
import { FeaturesGrid } from '@registry/angular/features-grid'
import { TestimonialsGrid } from '@registry/angular/testimonials-grid'
import { ContactSplit } from '@registry/angular/contact-split'
import { FooterColumns } from '@registry/angular/footer-columns'
import { IsometricCity } from '@registry-pro/angular/isometric-city'
import { examples, footer, nav, perks, popular, reviews, versus, ways, themeStyle } from '../template-content/city-rentals'

// City rentals: Skyline, homes to rent in fast cities: a search hero over a city whose windows light up, a comparison with agencies, what you get, renters’ words and a contact half, in night-blue and amber.
@Component({
  selector: 'demo-city-rentals',
  imports: [Navbar, HeroSearch, FeaturesCompare, FeaturesGrid, TestimonialsGrid, ContactSplit, FooterColumns, IsometricCity],
  template: `
    <div data-slot="template-page">
      <main data-template="city-rentals" data-us="" data-us-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Skyline'" [links]="nav" [value]="'rent'" [cta]="'List a home'"></us-navbar></div>
        <div data-slot="template-section" data-backdrop="isometric-city">
          <us-isometric-city [speed]="0.6"></us-isometric-city>
          <us-hero-search [heading]="'Find a home in a city you just moved to'" [subheading]="'Every home visited by us, a live video tour, no agency fee and keys in a week, in twelve cities.'" [examples]="examples" [popular]="popular" [button]="'Search homes'"></us-hero-search>
        </div>
        <div data-slot="template-section"><us-features-compare [heading]="'Renting, without the agency'" [rows]="versus" [subheading]="'What changes when the landlord pays the fee.'" [us]="'Skyline'" [them]="'Agencies'"></us-features-compare></div>
        <div data-slot="template-section"><us-features-grid [title]="'What you get'" [items]="perks" [subtitle]="'From the first search to the broken boiler.'"></us-features-grid></div>
        <div data-slot="template-section"><us-testimonials-grid [title]="'People who moved with us'" [items]="reviews" [subtitle]="'From 38 countries to 12 cities.'"></us-testimonials-grid></div>
        <div data-slot="template-section"><us-contact-split [heading]="'Talk to a local'" [ways]="ways" [subheading]="'Our teams live in the cities they rent in.'" [topics]="['Renting', 'Landlords', 'Press', 'Other']" [city]="'Lisbon'"></us-contact-split></div>
        <div data-slot="template-section"><us-footer-columns [brand]="'Skyline'" [columns]="footer" [tagline]="'Homes to rent in cities that move fast.'" [legal]="'© 2026 Skyline Homes BV'"></us-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly examples = examples
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly perks = perks
  protected readonly popular = popular
  protected readonly reviews = reviews
  protected readonly versus = versus
  protected readonly ways = ways
  protected readonly themeStyle = themeStyle
}
