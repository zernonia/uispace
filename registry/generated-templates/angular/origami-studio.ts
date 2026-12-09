import { Component } from '@angular/core'
import { Navbar } from './components/uiverse/navbar'
import { HeroCentered } from './components/uiverse/hero-centered'
import { ProductGrid } from './components/uiverse/product-grid'
import { FeaturesSteps } from './components/uiverse/features-steps'
import { ResourceLibrary } from './components/uiverse/resource-library'
import { TestimonialsMarquee } from './components/uiverse/testimonials-marquee'
import { CtaEmail } from './components/uiverse/cta-email'
import { FooterNewsletter } from './components/uiverse/footer-newsletter'
import { OrigamiCrane } from './components/uiverse-pro/origami-crane'
import { ParticleMorph } from './components/uiverse-pro/particle-morph'
import { footer, how, kits, nav, tutorials, voices, themeStyle } from './content'

// Craft shop: Fold, paper and lessons for origami: a crane folding itself behind the hero, the kits, three steps, a tutorial library, customers’ words and a sign-up over paper particles that change shape.
@Component({
  selector: 'app-origami-studio',
  imports: [Navbar, HeroCentered, ProductGrid, FeaturesSteps, ResourceLibrary, TestimonialsMarquee, CtaEmail, FooterNewsletter, OrigamiCrane, ParticleMorph],
  template: `
    <main data-template="origami-studio" data-uv-scheme="light" [attr.style]="themeStyle">
      <div data-slot="template-section"><uv-navbar [brand]="'Fold'" [links]="nav" [value]="'shop'" [cta]="'Shop kits'"></uv-navbar></div>
      <div data-slot="template-section" data-backdrop="origami-crane">
        <uv-origami-crane [speed]="0.5"></uv-origami-crane>
        <uv-hero-centered [badge]="'New: modular stars kit'" [title]="'One square of paper, a thousand things'" [subtitle]="'Japanese washi, kits cut to size and slow videos that show every crease. Your first crane takes twelve minutes.'" [primary]="'Shop kits'" [secondary]="'Fold a crane now'"></uv-hero-centered>
      </div>
      <div data-slot="template-section"><uv-product-grid [heading]="'Kits and paper'" [subheading]="'Everything cut, printed and ready.'" [items]="kits" [currency]="'GBP'"></uv-product-grid></div>
      <div data-slot="template-section"><uv-features-steps [title]="'How it works'" [subtitle]="'Calm, slow, and very satisfying.'" [items]="how"></uv-features-steps></div>
      <div data-slot="template-section"><uv-resource-library [heading]="'Learn to fold'" [subheading]="'Free videos, guides and printable diagrams.'" [resources]="tutorials"></uv-resource-library></div>
      <div data-slot="template-section"><uv-testimonials-marquee [title]="'Folders say'" [items]="voices"></uv-testimonials-marquee></div>
      <div data-slot="template-section" data-backdrop="particle-morph">
        <uv-particle-morph [speed]="0.5"></uv-particle-morph>
        <uv-cta-email [title]="'A new model every Sunday'" [subtitle]="'One diagram, one video, ten quiet minutes.'" [placeholder]="'you@email.com'" [button]="'Send me folds'"></uv-cta-email>
      </div>
      <div data-slot="template-section"><uv-footer-newsletter [brand]="'Fold'" [tagline]="'Paper, kits and lessons.'" [columns]="footer" [note]="'Folded in Bath'"></uv-footer-newsletter></div>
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
