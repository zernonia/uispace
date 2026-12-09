// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroApp } from '@registry/angular/hero-app'
import { FeaturesScroll } from '@registry/angular/features-scroll'
import { ReviewsSummary } from '@registry/angular/reviews-summary'
import { PricingSingle } from '@registry/angular/pricing-single'
import { CtaDownload } from '@registry/angular/cta-download'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { RainGlass } from '@registry-pro/angular/rain-glass'
import { BirdFlock } from '@registry-pro/angular/bird-flock'
import { footer, platforms, reviews, screens, story, themeStyle } from '../template-content/weather-app'

// Weather app: Nimbus, weather that tells you what to wear: a rain-on-glass hero with the app sliding through screens, the features told as you scroll, reviews, one plan and a download with birds wheeling behind it.
@Component({
  selector: 'demo-weather-app',
  imports: [Navbar, HeroApp, FeaturesScroll, ReviewsSummary, PricingSingle, CtaDownload, FooterNewsletter, RainGlass, BirdFlock],
  template: `
    <div data-slot="template-page">
      <main data-template="weather-app" data-uv-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar [brand]="'Nimbus'" [links]="[{ id: 'app', label: 'App' }, { id: 'plus', label: 'Nimbus+' }, { id: 'data', label: 'Our data' }]" [value]="'app'" [cta]="'Get Nimbus'"></uv-navbar></div>
        <div data-slot="template-section" data-backdrop="rain-glass">
          <uv-rain-glass></uv-rain-glass>
          <uv-hero-app [heading]="'Know when to take the umbrella'" [subheading]="'Rain to the minute, and what to wear in plain words. Nimbus blends radar from four agencies, so it is right more often than the sky.'" [screens]="screens" [rating]="'4.8 from 96,000 ratings'"></uv-hero-app>
        </div>
        <div data-slot="template-section"><uv-features-scroll [heading]="'Weather, translated'" [subheading]="'Scroll for the three things Nimbus does differently.'" [items]="story"></uv-features-scroll></div>
        <div data-slot="template-section"><uv-reviews-summary [reviews]="reviews" [heading]="'Dry, happy people'"></uv-reviews-summary></div>
        <div data-slot="template-section"><uv-pricing-single [plan]="'Nimbus+'" [text]="'Minute-by-minute rain, plans that move with the weather and no ads. Share with your family.'" [monthly]="3" [yearly]="2" [features]="['Minute rain alerts', 'Plan around rain', 'No ads', 'Family sharing', 'Widgets']" [minSeats]="1"></uv-pricing-single></div>
        <div data-slot="template-section" data-backdrop="bird-flock">
          <uv-bird-flock></uv-bird-flock>
          <uv-cta-download [heading]="'Free, with no ads for a month'" [subheading]="'Then free forever, or Nimbus+ for the good stuff.'" [app]="'Nimbus'" [version]="'7.1'" [platforms]="platforms"></uv-cta-download>
        </div>
        <div data-slot="template-section"><uv-footer-newsletter [brand]="'Nimbus'" [tagline]="'Weather, translated.'" [columns]="footer" [note]="'Made in Edinburgh, where it rains'"></uv-footer-newsletter></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly footer = footer
  protected readonly platforms = platforms
  protected readonly reviews = reviews
  protected readonly screens = screens
  protected readonly story = story
  protected readonly themeStyle = themeStyle
}
