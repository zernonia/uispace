// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroCentered } from '@registry/angular/hero-centered'
import { BlogFeatured } from '@registry/angular/blog-featured'
import { FeaturesBento } from '@registry/angular/features-bento'
import { TestimonialsCarousel } from '@registry/angular/testimonials-carousel'
import { ContactSplit } from '@registry/angular/contact-split'
import { FooterColumns } from '@registry/angular/footer-columns'
import { HorizonSun } from '@registry-pro/angular/horizon-sun'
import { PaperBoat } from '@registry-pro/angular/paper-boat'
import { footer, nav, offers, stories, ways, words, themeStyle } from '../template-content/photography'

// Photographer portfolio: Afterlight, a landscape photographer: a dusky serif page opening on a low sun over water, stories with a featured cover, prints and workshops in a bento, kind words and a contact half beside a paper boat in the rain.
@Component({
  selector: 'demo-photography',
  imports: [Navbar, HeroCentered, BlogFeatured, FeaturesBento, TestimonialsCarousel, ContactSplit, FooterColumns, HorizonSun, PaperBoat],
  template: `
    <div data-slot="template-page">
      <main data-template="photography" data-uv-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar [brand]="'Afterlight'" [links]="nav" [value]="'stories'" [cta]="'Shop prints'"></uv-navbar></div>
        <div data-slot="template-section" data-backdrop="horizon-sun">
          <uv-horizon-sun [speed]="0.5"></uv-horizon-sun>
          <uv-hero-centered [badge]="'New print edition: Skye, November'" [title]="'I wait for the light so you do not have to'" [subtitle]="'Elin Hart photographs the north of Scotland and Norway, mostly at the edges of the day. Prints, books and small workshops.'" [primary]="'See the stories'" [secondary]="'Shop prints'"></uv-hero-centered>
        </div>
        <div data-slot="template-section"><uv-blog-featured [heading]="'Stories'" [subheading]="'Where the pictures came from.'" [posts]="stories"></uv-blog-featured></div>
        <div data-slot="template-section"><uv-features-bento [title]="'Prints, workshops and commissions'" [subtitle]="'Ways to take the light home.'" [items]="offers"></uv-features-bento></div>
        <div data-slot="template-section"><uv-testimonials-carousel [heading]="'Kind words'" [items]="words"></uv-testimonials-carousel></div>
        <div data-slot="template-section" data-backdrop="paper-boat">
          <uv-paper-boat [speed]="0.6"></uv-paper-boat>
          <uv-contact-split [heading]="'Commissions and questions'" [subheading]="'Hotels, books, albums and the occasional wedding on a hill.'" [ways]="ways" [city]="'Isle of Skye'" [topics]="['Prints', 'Workshop', 'Commission', 'Licensing']"></uv-contact-split>
        </div>
        <div data-slot="template-section"><uv-footer-columns [brand]="'Afterlight'" [tagline]="'Landscape photography from the far north.'" [columns]="footer" [legal]="'© 2026 Elin Hart. All photographs reserved.'"></uv-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly offers = offers
  protected readonly stories = stories
  protected readonly ways = ways
  protected readonly words = words
  protected readonly themeStyle = themeStyle
}
