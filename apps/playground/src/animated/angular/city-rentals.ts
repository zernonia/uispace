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
      <main data-template="city-rentals" data-uv-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar [brand]="'Skyline'" [links]="nav" [value]="'rent'" [cta]="'List a home'"></uv-navbar></div>
        <div data-slot="template-section" data-backdrop="isometric-city">
          <uv-isometric-city [speed]="0.6"></uv-isometric-city>
          <uv-hero-search [heading]="'Find a home in a city you just moved to'" [subheading]="'Every home visited by us, a live video tour, no agency fee and keys in a week, in twelve cities.'" [examples]="examples" [popular]="popular" [button]="'Search homes'"></uv-hero-search>
        </div>
        <div data-slot="template-section"><uv-features-compare [heading]="'Renting, without the agency'" [subheading]="'What changes when the landlord pays the fee.'" [us]="'Skyline'" [them]="'Agencies'" [rows]="versus"></uv-features-compare></div>
        <div data-slot="template-section"><uv-features-grid [title]="'What you get'" [subtitle]="'From the first search to the broken boiler.'" [items]="perks"></uv-features-grid></div>
        <div data-slot="template-section"><uv-testimonials-grid [title]="'People who moved with us'" [subtitle]="'From 38 countries to 12 cities.'" [items]="reviews"></uv-testimonials-grid></div>
        <div data-slot="template-section"><uv-contact-split [heading]="'Talk to a local'" [subheading]="'Our teams live in the cities they rent in.'" [ways]="ways" [city]="'Lisbon'" [topics]="['Renting', 'Landlords', 'Press', 'Other']"></uv-contact-split></div>
        <div data-slot="template-section"><uv-footer-columns [brand]="'Skyline'" [tagline]="'Homes to rent in cities that move fast.'" [columns]="footer" [legal]="'© 2026 Skyline Homes BV'"></uv-footer-columns></div>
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
