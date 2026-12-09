// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroApp } from '@registry/angular/hero-app'
import { StatsCounters } from '@registry/angular/stats-counters'
import { FeaturesScroll } from '@registry/angular/features-scroll'
import { DashboardActivity } from '@registry/angular/dashboard-activity'
import { PricingToggle } from '@registry/angular/pricing-toggle'
import { CtaDownload } from '@registry/angular/cta-download'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { Plasma } from '@registry-pro/angular/plasma'
import { RippleRings } from '@registry-pro/angular/ripple-rings'
import { coach, feed, footer, incoming, numbers, plans, platforms, screens, themeStyle } from '../template-content/fitness-app'

// Fitness app: Pulse, strength training that adapts: red on black, the app hero on a plasma storm, numbers that count up, coaching told as you scroll, a live feed of PRs, plans and a download over spreading rings.
@Component({
  selector: 'demo-fitness-app',
  imports: [Navbar, HeroApp, StatsCounters, FeaturesScroll, DashboardActivity, PricingToggle, CtaDownload, FooterNewsletter, Plasma, RippleRings],
  template: `
    <div data-slot="template-page">
      <main data-template="fitness-app" data-uv-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar [brand]="'PULSE'" [links]="[{ id: 'train', label: 'Train' }, { id: 'science', label: 'Science' }, { id: 'pricing', label: 'Pricing' }]" [value]="'train'" [cta]="'Start training'"></uv-navbar></div>
        <div data-slot="template-section" data-backdrop="plasma">
          <uv-plasma [speed]="0.5"></uv-plasma>
          <uv-hero-app [heading]="'Get stronger without guessing'" [subheading]="'Pulse writes your programme, checks your form with the camera and tells you when to push and when to rest.'" [screens]="screens" [rating]="'4.9 from 58,000 lifters'"></uv-hero-app>
        </div>
        <div data-slot="template-section"><uv-stats-counters [heading]="'Lifted with Pulse'" [subtitle]="'Since launch in 2024.'" [items]="numbers"></uv-stats-counters></div>
        <div data-slot="template-section"><uv-features-scroll [heading]="'A coach in your pocket'" [subheading]="'Scroll through a training week.'" [items]="coach"></uv-features-scroll></div>
        <div data-slot="template-section"><uv-dashboard-activity [items]="feed" [incoming]="incoming" [heading]="'Happening now in Pulse'"></uv-dashboard-activity></div>
        <div data-slot="template-section"><uv-pricing-toggle [title]="'Train free, or with a coach'" [subtitle]="'Pulse Coach is free for 14 days.'" [plans]="plans"></uv-pricing-toggle></div>
        <div data-slot="template-section" data-backdrop="ripple-rings">
          <uv-ripple-rings></uv-ripple-rings>
          <uv-cta-download [heading]="'Your first programme is ready'" [subheading]="'Answer four questions; Pulse does the rest.'" [app]="'Pulse'" [version]="'4.0'" [platforms]="platforms"></uv-cta-download>
        </div>
        <div data-slot="template-section"><uv-footer-newsletter [brand]="'Pulse'" [tagline]="'Get stronger without guessing.'" [columns]="footer" [note]="'Built in Stockholm'"></uv-footer-newsletter></div>
      </main>
    </div>
  `,
})
export class Example {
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
