// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NavbarMega } from '@registry/angular/navbar-mega'
import { HeroCentered } from '@registry/angular/hero-centered'
import { LogosMarquee } from '@registry/angular/logos-marquee'
import { FeaturesBento } from '@registry/angular/features-bento'
import { FeaturesScroll } from '@registry/angular/features-scroll'
import { TestimonialsMarquee } from '@registry/angular/testimonials-marquee'
import { PricingToggle } from '@registry/angular/pricing-toggle'
import { CtaDownload } from '@registry/angular/cta-download'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { IridescentKnot } from '@registry-pro/angular/iridescent-knot'
import { GradientMesh } from '@registry/angular/gradient-mesh'
import { footer, menus, plans, platforms, story, studios, tiles, voices, themeStyle } from '../template-content/design-tool'

// Design tool: Prismatic, design for motion and 3D: an iridescent knot turning behind the hero, studios, a bento, the workflow told as you scroll, designers’ words, plans and a download over a gradient mesh.
@Component({
  selector: 'demo-design-tool',
  imports: [NavbarMega, HeroCentered, LogosMarquee, FeaturesBento, FeaturesScroll, TestimonialsMarquee, PricingToggle, CtaDownload, FooterNewsletter, IridescentKnot, GradientMesh],
  template: `
    <div data-slot="template-page">
      <main data-template="design-tool" data-us-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar-mega [brand]="'Prismatic'" [menus]="menus" [links]="['Pricing', 'Enterprise']" [cta]="'Start designing'"></us-navbar-mega></div>
        <div data-slot="template-section" data-backdrop="iridescent-knot">
          <us-iridescent-knot [speed]="0.5"></us-iridescent-knot>
          <us-hero-centered [badge]="'New: glass and iridescent materials'" [title]="'Design things that move'" [subtitle]="'Vectors, 3D and motion on one canvas, with springs instead of keyframes and code your engineers will keep.'" [primary]="'Start designing'" [secondary]="'Watch the film'"></us-hero-centered>
        </div>
        <div data-slot="template-section"><us-logos-marquee [heading]="'Studios designing in Prismatic'" [logos]="studios"></us-logos-marquee></div>
        <div data-slot="template-section"><us-features-bento [title]="'Motion is design'" [subtitle]="'Everything you need to make it, and nothing to fight.'" [items]="tiles"></us-features-bento></div>
        <div data-slot="template-section"><us-features-scroll [heading]="'Idea to shipped'" [subheading]="'Scroll through a file.'" [items]="story"></us-features-scroll></div>
        <div data-slot="template-section"><us-testimonials-marquee [title]="'Designers say'" [items]="voices"></us-testimonials-marquee></div>
        <div data-slot="template-section"><us-pricing-toggle [title]="'Free to start'" [subtitle]="'Viewers are always free.'" [plans]="plans"></us-pricing-toggle></div>
        <div data-slot="template-section" data-backdrop="gradient-mesh">
          <us-gradient-mesh [speed]="0.5"></us-gradient-mesh>
          <us-cta-download [heading]="'Prismatic for desktop'" [subheading]="'Offline files, local fonts and the GPU you paid for.'" [app]="'Prismatic'" [version]="'3.4'" [platforms]="platforms"></us-cta-download>
        </div>
        <div data-slot="template-section"><us-footer-newsletter [brand]="'Prismatic'" [tagline]="'Design things that move.'" [columns]="footer" [note]="'Made in Copenhagen'" [heading]="'Get the monthly drop'" [text]="'New components, blocks and the stories behind them. One email a month.'"></us-footer-newsletter></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly footer = footer
  protected readonly menus = menus
  protected readonly plans = plans
  protected readonly platforms = platforms
  protected readonly story = story
  protected readonly studios = studios
  protected readonly tiles = tiles
  protected readonly voices = voices
  protected readonly themeStyle = themeStyle
}
