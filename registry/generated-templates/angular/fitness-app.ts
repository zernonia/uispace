import { Component } from '@angular/core'
import { Navbar } from './components/uispace/navbar'
import { HeroApp } from './components/uispace/hero-app'
import { StatsCounters } from './components/uispace/stats-counters'
import { FeaturesScroll } from './components/uispace/features-scroll'
import { DashboardActivity } from './components/uispace/dashboard-activity'
import { PricingToggle } from './components/uispace/pricing-toggle'
import { CtaDownload } from './components/uispace/cta-download'
import { FooterNewsletter } from './components/uispace/footer-newsletter'
import { Plasma } from './components/uispace-pro/plasma'
import { RippleRings } from './components/uispace/ripple-rings'
import { coach, feed, footer, incoming, numbers, plans, platforms, screens, themeStyle } from './content'

// Fitness app: Pulse, strength training that adapts: red on black, the app hero on a plasma storm, numbers that count up, coaching told as you scroll, a live feed of PRs, plans and a download over spreading rings.
@Component({
  selector: 'app-fitness-app',
  imports: [Navbar, HeroApp, StatsCounters, FeaturesScroll, DashboardActivity, PricingToggle, CtaDownload, FooterNewsletter, Plasma, RippleRings],
  template: `
    <main data-template="fitness-app" data-us="" data-us-scheme="dark" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-navbar [brand]="'PULSE'" [links]="[{ id: 'train', label: 'Train' }, { id: 'science', label: 'Science' }, { id: 'pricing', label: 'Pricing' }]" [value]="'train'" [cta]="'Start training'"></us-navbar></div>
      <div data-slot="template-section" data-backdrop="plasma">
        <us-plasma [speed]="0.5"></us-plasma>
        <us-hero-app [heading]="'Get stronger without guessing'" [screens]="screens" [subheading]="'Pulse writes your programme, checks your form with the camera and tells you when to push and when to rest.'" [rating]="'4.9 from 58,000 lifters'"></us-hero-app>
      </div>
      <div data-slot="template-section"><us-stats-counters [items]="numbers" [heading]="'Lifted with Pulse'" [subtitle]="'Since launch in 2024.'"></us-stats-counters></div>
      <div data-slot="template-section"><us-features-scroll [heading]="'A coach in your pocket'" [items]="coach" [subheading]="'Scroll through a training week.'"></us-features-scroll></div>
      <div data-slot="template-section"><us-dashboard-activity [items]="feed" [heading]="'Happening now in Pulse'" [incoming]="incoming"></us-dashboard-activity></div>
      <div data-slot="template-section"><us-pricing-toggle [title]="'Train free, or with a coach'" [plans]="plans" [subtitle]="'Pulse Coach is free for 14 days.'"></us-pricing-toggle></div>
      <div data-slot="template-section" data-backdrop="ripple-rings">
        <us-ripple-rings></us-ripple-rings>
        <us-cta-download [heading]="'Your first programme is ready'" [platforms]="platforms" [subheading]="'Answer four questions; Pulse does the rest.'" [app]="'Pulse'" [version]="'4.0'"></us-cta-download>
      </div>
      <div data-slot="template-section"><us-footer-newsletter [brand]="'Pulse'" [columns]="footer" [tagline]="'Get stronger without guessing.'" [note]="'Built in Stockholm'"></us-footer-newsletter></div>
    </main>
  `,
})
export class FitnessAppPage {
  protected readonly coach = coach
  protected readonly feed = feed
  protected readonly footer = footer
  protected readonly incoming = incoming
  protected readonly numbers = numbers
  protected readonly plans = plans
  protected readonly platforms = platforms
  protected readonly screens = screens
  protected readonly themeStyle = themeStyle
}
