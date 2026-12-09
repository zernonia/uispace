import { Component } from '@angular/core'
import { Navbar } from './components/uiverse/navbar'
import { HeroApp } from './components/uiverse/hero-app'
import { FeaturesList } from './components/uiverse/features-list'
import { PodcastEpisodes } from './components/uiverse/podcast-episodes'
import { ReviewsSummary } from './components/uiverse/reviews-summary'
import { PricingSingle } from './components/uiverse/pricing-single'
import { CtaDownload } from './components/uiverse/cta-download'
import { FooterNewsletter } from './components/uiverse/footer-newsletter'
import { SoundSphere } from './components/uiverse-pro/sound-sphere'
import { PointWave } from './components/uiverse-pro/point-wave'
import { features, footer, platforms, reviews, screens, sessions, themeStyle } from './content'

// Music app: Wavelength, music that adapts to what you are doing: a hot-pink night page whose app hero sits on a pulsing sound sphere, with live sessions, reviews, one plan and a download over a rolling sea of points.
@Component({
  selector: 'app-music-app',
  imports: [Navbar, HeroApp, FeaturesList, PodcastEpisodes, ReviewsSummary, PricingSingle, CtaDownload, FooterNewsletter, SoundSphere, PointWave],
  template: `
    <main data-template="music-app" data-uv-scheme="dark" [attr.style]="themeStyle">
      <div data-slot="template-section"><uv-navbar [brand]="'Wavelength'" [links]="[{ id: 'listen', label: 'Listen' }, { id: 'sessions', label: 'Sessions' }, { id: 'pricing', label: 'Pricing' }]" [value]="'listen'" [cta]="'Get the app'"></uv-navbar></div>
      <div data-slot="template-section" data-backdrop="sound-sphere">
        <uv-sound-sphere [speed]="0.8"></uv-sound-sphere>
        <uv-hero-app [heading]="'Music that knows what you are doing'" [subheading]="'Writing, coding, running or falling asleep: Wavelength plays music made for the moment, and never the same mix twice.'" [screens]="screens" [rating]="'4.9 from 41,000 ratings'"></uv-hero-app>
      </div>
      <div data-slot="template-section"><uv-features-list [heading]="'Not a playlist. A soundtrack.'" [subheading]="'Generated from stems recorded by real musicians, shaped by what you are doing right now.'" [eyebrow]="'How it works'" [items]="features" [button]="'Hear a sample'"></uv-features-list></div>
      <div data-slot="template-section"><uv-podcast-episodes [show]="'Live sessions'" [heading]="'Recorded this week'" [episodes]="sessions"></uv-podcast-episodes></div>
      <div data-slot="template-section"><uv-reviews-summary [reviews]="reviews" [heading]="'What listeners say'"></uv-reviews-summary></div>
      <div data-slot="template-section"><uv-pricing-single [plan]="'Wavelength Premium'" [text]="'Every mode, offline downloads and the live sessions. Share it with your household.'" [monthly]="9" [yearly]="7" [features]="['Every mode', 'Offline downloads', 'Live sessions', 'Up to 6 people', 'Sleep fade']" [minSeats]="1"></uv-pricing-single></div>
      <div data-slot="template-section" data-backdrop="point-wave">
        <uv-point-wave></uv-point-wave>
        <uv-cta-download [heading]="'Press play on focus'" [subheading]="'Free for a month, then less than a coffee.'" [app]="'Wavelength'" [version]="'5.2'" [platforms]="platforms"></uv-cta-download>
      </div>
      <div data-slot="template-section"><uv-footer-newsletter [brand]="'Wavelength'" [tagline]="'Music that knows what you are doing.'" [columns]="footer" [note]="'Made in Amsterdam'"></uv-footer-newsletter></div>
    </main>
  `,
})
export class MusicAppPage {
  protected readonly features = features
  protected readonly footer = footer
  protected readonly platforms = platforms
  protected readonly reviews = reviews
  protected readonly screens = screens
  protected readonly sessions = sessions
  protected readonly themeStyle = themeStyle
}
