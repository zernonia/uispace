// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroApp } from '@registry/angular/hero-app'
import { FeaturesList } from '@registry/angular/features-list'
import { PodcastEpisodes } from '@registry/angular/podcast-episodes'
import { ReviewsSummary } from '@registry/angular/reviews-summary'
import { PricingSingle } from '@registry/angular/pricing-single'
import { CtaDownload } from '@registry/angular/cta-download'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { SoundSphere } from '@registry-pro/angular/sound-sphere'
import { PointWave } from '@registry-pro/angular/point-wave'
import { features, footer, platforms, reviews, screens, sessions, themeStyle } from '../template-content/music-app'

// Music app: Wavelength, music that adapts to what you are doing: a hot-pink night page whose app hero sits on a pulsing sound sphere, with live sessions, reviews, one plan and a download over a rolling sea of points.
@Component({
  selector: 'demo-music-app',
  imports: [Navbar, HeroApp, FeaturesList, PodcastEpisodes, ReviewsSummary, PricingSingle, CtaDownload, FooterNewsletter, SoundSphere, PointWave],
  template: `
    <div data-slot="template-page">
      <main data-template="music-app" data-us-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Wavelength'" [links]="[{ id: 'listen', label: 'Listen' }, { id: 'sessions', label: 'Sessions' }, { id: 'pricing', label: 'Pricing' }]" [value]="'listen'" [cta]="'Get the app'"></us-navbar></div>
        <div data-slot="template-section" data-backdrop="sound-sphere">
          <us-sound-sphere [speed]="0.8"></us-sound-sphere>
          <us-hero-app [heading]="'Music that knows what you are doing'" [subheading]="'Writing, coding, running or falling asleep: Wavelength plays music made for the moment, and never the same mix twice.'" [screens]="screens" [rating]="'4.9 from 41,000 ratings'"></us-hero-app>
        </div>
        <div data-slot="template-section"><us-features-list [heading]="'Not a playlist. A soundtrack.'" [subheading]="'Generated from stems recorded by real musicians, shaped by what you are doing right now.'" [eyebrow]="'How it works'" [items]="features" [button]="'Hear a sample'"></us-features-list></div>
        <div data-slot="template-section"><us-podcast-episodes [show]="'Live sessions'" [heading]="'Recorded this week'" [episodes]="sessions"></us-podcast-episodes></div>
        <div data-slot="template-section"><us-reviews-summary [reviews]="reviews" [heading]="'What listeners say'"></us-reviews-summary></div>
        <div data-slot="template-section"><us-pricing-single [plan]="'Wavelength Premium'" [text]="'Every mode, offline downloads and the live sessions. Share it with your household.'" [monthly]="9" [yearly]="7" [features]="['Every mode', 'Offline downloads', 'Live sessions', 'Up to 6 people', 'Sleep fade']" [minSeats]="1"></us-pricing-single></div>
        <div data-slot="template-section" data-backdrop="point-wave">
          <us-point-wave></us-point-wave>
          <us-cta-download [heading]="'Press play on focus'" [subheading]="'Free for a month, then less than a coffee.'" [app]="'Wavelength'" [version]="'5.2'" [platforms]="platforms"></us-cta-download>
        </div>
        <div data-slot="template-section"><us-footer-newsletter [brand]="'Wavelength'" [tagline]="'Music that knows what you are doing.'" [columns]="footer" [note]="'Made in Amsterdam'" [heading]="'Get the monthly drop'" [text]="'New components, blocks and the stories behind them. One email a month.'"></us-footer-newsletter></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly features = features
  protected readonly footer = footer
  protected readonly platforms = platforms
  protected readonly reviews = reviews
  protected readonly screens = screens
  protected readonly sessions = sessions
  protected readonly themeStyle = themeStyle
}
