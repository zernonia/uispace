import { Component } from '@angular/core'
import { Navbar } from './components/uispace/navbar'
import { HeroCentered } from './components/uispace/hero-centered'
import { ProductGrid } from './components/uispace/product-grid'
import { FeaturesSteps } from './components/uispace/features-steps'
import { ResourceLibrary } from './components/uispace/resource-library'
import { TestimonialsMarquee } from './components/uispace/testimonials-marquee'
import { CtaEmail } from './components/uispace/cta-email'
import { FooterNewsletter } from './components/uispace/footer-newsletter'
import { OrigamiCrane } from './components/uispace-pro/origami-crane'
import { ParticleMorph } from './components/uispace-pro/particle-morph'
import { footer, how, kits, nav, tutorials, voices, themeStyle } from './content'

// Craft shop: Fold, paper and lessons for origami: a crane folding itself behind the hero, the kits, three steps, a tutorial library, customers’ words and a sign-up over paper particles that change shape.
@Component({
  selector: 'app-origami-studio',
  imports: [Navbar, HeroCentered, ProductGrid, FeaturesSteps, ResourceLibrary, TestimonialsMarquee, CtaEmail, FooterNewsletter, OrigamiCrane, ParticleMorph],
  template: `
    <main data-template="origami-studio" data-us="" data-us-scheme="light" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-navbar [brand]="'Fold'" [links]="nav" [value]="'shop'" [cta]="'Shop kits'"></us-navbar></div>
      <div data-slot="template-section" data-backdrop="origami-crane">
        <us-origami-crane [speed]="0.5"></us-origami-crane>
        <us-hero-centered [title]="'One square of paper, a thousand things'" [badge]="'New: modular stars kit'" [subtitle]="'Japanese washi, kits cut to size and slow videos that show every crease. Your first crane takes twelve minutes.'" [primary]="'Shop kits'" [secondary]="'Fold a crane now'"></us-hero-centered>
      </div>
      <div data-slot="template-section"><us-product-grid [heading]="'Kits and paper'" [items]="kits" [subheading]="'Everything cut, printed and ready.'" [currency]="'GBP'"></us-product-grid></div>
      <div data-slot="template-section"><us-features-steps [title]="'How it works'" [items]="how" [subtitle]="'Calm, slow, and very satisfying.'"></us-features-steps></div>
      <div data-slot="template-section"><us-resource-library [heading]="'Learn to fold'" [resources]="tutorials" [subheading]="'Free videos, guides and printable diagrams.'"></us-resource-library></div>
      <div data-slot="template-section"><us-testimonials-marquee [title]="'Folders say'" [items]="voices"></us-testimonials-marquee></div>
      <div data-slot="template-section" data-backdrop="particle-morph">
        <us-particle-morph [speed]="0.5"></us-particle-morph>
        <us-cta-email [title]="'A new model every Sunday'" [subtitle]="'One diagram, one video, ten quiet minutes.'" [placeholder]="'you@email.com'" [button]="'Send me folds'"></us-cta-email>
      </div>
      <div data-slot="template-section"><us-footer-newsletter [brand]="'Fold'" [columns]="footer" [tagline]="'Paper, kits and lessons.'" [note]="'Folded in Bath'"></us-footer-newsletter></div>
    </main>
  `,
})
export class OrigamiStudioPage {
  protected readonly footer = footer
  protected readonly how = how
  protected readonly kits = kits
  protected readonly nav = nav
  protected readonly tutorials = tutorials
  protected readonly voices = voices
  protected readonly themeStyle = themeStyle
}
