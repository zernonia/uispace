// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroCentered } from '@registry/angular/hero-centered'
import { ProductGrid } from '@registry/angular/product-grid'
import { FeaturesSteps } from '@registry/angular/features-steps'
import { ResourceLibrary } from '@registry/angular/resource-library'
import { TestimonialsMarquee } from '@registry/angular/testimonials-marquee'
import { CtaEmail } from '@registry/angular/cta-email'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { OrigamiCrane } from '@registry-pro/angular/origami-crane'
import { ParticleMorph } from '@registry-pro/angular/particle-morph'
import { footer, how, kits, nav, tutorials, voices, themeStyle } from '../template-content/origami-studio'

// Craft shop: Fold, paper and lessons for origami: a crane folding itself behind the hero, the kits, three steps, a tutorial library, customers’ words and a sign-up over paper particles that change shape.
@Component({
  selector: 'demo-origami-studio',
  imports: [Navbar, HeroCentered, ProductGrid, FeaturesSteps, ResourceLibrary, TestimonialsMarquee, CtaEmail, FooterNewsletter, OrigamiCrane, ParticleMorph],
  template: `
    <div data-slot="template-page">
      <main data-template="origami-studio" data-us-scheme="light" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Fold'" [links]="nav" [value]="'shop'" [cta]="'Shop kits'"></us-navbar></div>
        <div data-slot="template-section" data-backdrop="origami-crane">
          <us-origami-crane [speed]="0.5"></us-origami-crane>
          <us-hero-centered [badge]="'New: modular stars kit'" [title]="'One square of paper, a thousand things'" [subtitle]="'Japanese washi, kits cut to size and slow videos that show every crease. Your first crane takes twelve minutes.'" [primary]="'Shop kits'" [secondary]="'Fold a crane now'"></us-hero-centered>
        </div>
        <div data-slot="template-section"><us-product-grid [heading]="'Kits and paper'" [subheading]="'Everything cut, printed and ready.'" [items]="kits" [currency]="'GBP'"></us-product-grid></div>
        <div data-slot="template-section"><us-features-steps [title]="'How it works'" [subtitle]="'Calm, slow, and very satisfying.'" [items]="how"></us-features-steps></div>
        <div data-slot="template-section"><us-resource-library [heading]="'Learn to fold'" [subheading]="'Free videos, guides and printable diagrams.'" [resources]="tutorials"></us-resource-library></div>
        <div data-slot="template-section"><us-testimonials-marquee [title]="'Folders say'" [items]="voices"></us-testimonials-marquee></div>
        <div data-slot="template-section" data-backdrop="particle-morph">
          <us-particle-morph [speed]="0.5"></us-particle-morph>
          <us-cta-email [title]="'A new model every Sunday'" [subtitle]="'One diagram, one video, ten quiet minutes.'" [placeholder]="'you@email.com'" [button]="'Send me folds'"></us-cta-email>
        </div>
        <div data-slot="template-section"><us-footer-newsletter [brand]="'Fold'" [tagline]="'Paper, kits and lessons.'" [columns]="footer" [note]="'Folded in Bath'" [heading]="'Get the monthly drop'" [text]="'New components, blocks and the stories behind them. One email a month.'"></us-footer-newsletter></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly footer = footer
  protected readonly how = how
  protected readonly kits = kits
  protected readonly nav = nav
  protected readonly tutorials = tutorials
  protected readonly voices = voices
  protected readonly themeStyle = themeStyle
}
