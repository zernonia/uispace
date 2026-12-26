import { Component } from '@angular/core'
import { Navbar } from './components/uispace/navbar'
import { HeroSearch } from './components/uispace/hero-search'
import { FeaturesCompare } from './components/uispace/features-compare'
import { FeaturesGrid } from './components/uispace/features-grid'
import { TestimonialsGrid } from './components/uispace/testimonials-grid'
import { ContactSplit } from './components/uispace/contact-split'
import { FooterColumns } from './components/uispace/footer-columns'
import { IsometricCity } from './components/uispace-pro/isometric-city'
import { examples, footer, nav, perks, popular, reviews, versus, ways, themeStyle } from './content'

// City rentals: Skyline, homes to rent in fast cities: a search hero over a city whose windows light up, a comparison with agencies, what you get, renters’ words and a contact half, in night-blue and amber.
@Component({
  selector: 'app-city-rentals',
  imports: [Navbar, HeroSearch, FeaturesCompare, FeaturesGrid, TestimonialsGrid, ContactSplit, FooterColumns, IsometricCity],
  template: `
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
  `,
})
export class CityRentalsPage {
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
