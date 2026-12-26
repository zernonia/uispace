import { Component } from '@angular/core'
import { Navbar } from './components/uispace/navbar'
import { HeroIssue } from './components/uispace/hero-issue'
import { BlogFeatured } from './components/uispace/blog-featured'
import { FeaturesBento } from './components/uispace/features-bento'
import { TestimonialsCarousel } from './components/uispace/testimonials-carousel'
import { PricingSingle } from './components/uispace/pricing-single'
import { FooterNewsletter } from './components/uispace/footer-newsletter'
import { footer, nav, pages, perks, stories, words, themeStyle } from './content'

// Print magazine: Inkwell, a printed quarterly about cities at night: the issue itself lies in the hero and its pages turn by hand, then the stories, why print, readers’ words and one plan.
@Component({
  selector: 'app-print-magazine',
  imports: [Navbar, HeroIssue, BlogFeatured, FeaturesBento, TestimonialsCarousel, PricingSingle, FooterNewsletter],
  template: `
    <main data-template="print-magazine" data-us="" data-us-scheme="light" data-template-look="guides" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-navbar [brand]="'Inkwell'" [links]="nav" [value]="'issues'" [cta]="'Subscribe'"></us-navbar></div>
      <div data-slot="template-section"><us-hero-issue [heading]="'Cities, told by the people awake in them'" [masthead]="'Inkwell'" [pages]="pages" [subheading]="'A printed quarterly of long stories and photographs. Pull a page and look inside.'" [primary]="'Subscribe'" [note]="'Four issues a year. No adverts.'" [issue]="'Issue 24: Night shifts'"></us-hero-issue></div>
      <div data-slot="template-section"><us-blog-featured [heading]="'From the latest issue'" [posts]="stories" [subheading]="'Three of the twelve stories.'"></us-blog-featured></div>
      <div data-slot="template-section"><us-features-bento [title]="'Why print'" [items]="perks" [subtitle]="'Because some things deserve paper.'"></us-features-bento></div>
      <div data-slot="template-section"><us-testimonials-carousel [items]="words" [heading]="'Readers'"></us-testimonials-carousel></div>
      <div data-slot="template-section"><us-pricing-single [plan]="'A year of Inkwell'" [monthly]="6" [yearly]="5" [features]="['4 printed issues', 'Back issues online', 'Reader nights', 'Free worldwide delivery']" [text]="'Four issues, every back issue online and a seat at reader nights. Delivered anywhere.'" [minSeats]="1" [unit]="'subscription'" [cta]="'Subscribe'"></us-pricing-single></div>
      <div data-slot="template-section"><us-footer-newsletter [brand]="'Inkwell'" [columns]="footer" [tagline]="'Cities, in print.'" [note]="'Printed in Verona'" [heading]="'One story, on us'" [text]="'A piece from the archive on the first Sunday of the month.'" [placeholder]="'you@example.com'"></us-footer-newsletter></div>
    </main>
  `,
})
export class PrintMagazinePage {
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly pages = pages
  protected readonly perks = perks
  protected readonly stories = stories
  protected readonly words = words
  protected readonly themeStyle = themeStyle
}
