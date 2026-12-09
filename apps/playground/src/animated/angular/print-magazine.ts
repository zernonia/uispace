// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroCentered } from '@registry/angular/hero-centered'
import { BlogFeatured } from '@registry/angular/blog-featured'
import { FeaturesBento } from '@registry/angular/features-bento'
import { TestimonialsCarousel } from '@registry/angular/testimonials-carousel'
import { PricingSingle } from '@registry/angular/pricing-single'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { Halftone } from '@registry-pro/angular/halftone'
import { footer, nav, perks, stories, words, themeStyle } from '../template-content/print-magazine'

// Print magazine: Inkwell, a printed quarterly about cities: a paper-white page with a moving halftone behind the hero, stories with a cover feature, why subscribe, readers’ words and one plan.
@Component({
  selector: 'demo-print-magazine',
  imports: [Navbar, HeroCentered, BlogFeatured, FeaturesBento, TestimonialsCarousel, PricingSingle, FooterNewsletter, Halftone],
  template: `
    <div data-slot="template-page">
      <main data-template="print-magazine" data-uv-scheme="light" data-template-look="guides" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar [brand]="'Inkwell'" [links]="nav" [value]="'issues'" [cta]="'Subscribe'"></uv-navbar></div>
        <div data-slot="template-section" data-backdrop="halftone">
          <uv-halftone [color]="'oklch(0.86 0.05 15)'"></uv-halftone>
          <uv-hero-centered [badge]="'Issue 24: Night shifts'" [title]="'Cities, told by the people awake in them'" [subtitle]="'A printed quarterly of long stories, photographs and drawings. One hundred and ninety-six pages, no adverts.'" [primary]="'Subscribe'" [secondary]="'Read a story'"></uv-hero-centered>
        </div>
        <div data-slot="template-section"><uv-blog-featured [heading]="'From the latest issue'" [subheading]="'Three of the twelve stories.'" [posts]="stories"></uv-blog-featured></div>
        <div data-slot="template-section"><uv-features-bento [title]="'Why print'" [subtitle]="'Because some things deserve paper.'" [items]="perks"></uv-features-bento></div>
        <div data-slot="template-section"><uv-testimonials-carousel [heading]="'Readers'" [items]="words"></uv-testimonials-carousel></div>
        <div data-slot="template-section"><uv-pricing-single [plan]="'A year of Inkwell'" [text]="'Four issues, every back issue online and a seat at reader nights. Delivered anywhere.'" [monthly]="6" [yearly]="5" [features]="['4 printed issues', 'Back issues online', 'Reader nights', 'Free worldwide delivery']" [minSeats]="1"></uv-pricing-single></div>
        <div data-slot="template-section"><uv-footer-newsletter [brand]="'Inkwell'" [tagline]="'Cities, in print.'" [columns]="footer" [note]="'Printed in Verona'"></uv-footer-newsletter></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly perks = perks
  protected readonly stories = stories
  protected readonly words = words
  protected readonly themeStyle = themeStyle
}
