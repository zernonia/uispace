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
import { GradientMesh } from '@registry-pro/angular/gradient-mesh'
import { footer, menus, plans, platforms, story, studios, tiles, voices, themeStyle } from '../template-content/design-tool'

// Design tool: Prismatic, design for motion and 3D: an iridescent knot turning behind the hero, studios, a bento, the workflow told as you scroll, designers’ words, plans and a download over a gradient mesh.
@Component({
  selector: 'demo-design-tool',
  imports: [NavbarMega, HeroCentered, LogosMarquee, FeaturesBento, FeaturesScroll, TestimonialsMarquee, PricingToggle, CtaDownload, FooterNewsletter, IridescentKnot, GradientMesh],
  template: `
    <div data-slot="template-page">
      <main data-template="design-tool" data-uv-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar-mega [brand]="'Prismatic'" [menus]="menus" [links]="['Pricing', 'Enterprise']" [cta]="'Start designing'"></uv-navbar-mega></div>
        <div data-slot="template-section" data-backdrop="iridescent-knot">
          <uv-iridescent-knot [speed]="0.5"></uv-iridescent-knot>
          <uv-hero-centered [badge]="'New: glass and iridescent materials'" [title]="'Design things that move'" [subtitle]="'Vectors, 3D and motion on one canvas, with springs instead of keyframes and code your engineers will keep.'" [primary]="'Start designing'" [secondary]="'Watch the film'"></uv-hero-centered>
        </div>
        <div data-slot="template-section"><uv-logos-marquee [heading]="'Studios designing in Prismatic'" [logos]="studios"></uv-logos-marquee></div>
        <div data-slot="template-section"><uv-features-bento [title]="'Motion is design'" [subtitle]="'Everything you need to make it, and nothing to fight.'" [items]="tiles"></uv-features-bento></div>
        <div data-slot="template-section"><uv-features-scroll [heading]="'Idea to shipped'" [subheading]="'Scroll through a file.'" [items]="story"></uv-features-scroll></div>
        <div data-slot="template-section"><uv-testimonials-marquee [title]="'Designers say'" [items]="voices"></uv-testimonials-marquee></div>
        <div data-slot="template-section"><uv-pricing-toggle [title]="'Free to start'" [subtitle]="'Viewers are always free.'" [plans]="plans"></uv-pricing-toggle></div>
        <div data-slot="template-section" data-backdrop="gradient-mesh">
          <uv-gradient-mesh [speed]="0.5"></uv-gradient-mesh>
          <uv-cta-download [heading]="'Prismatic for desktop'" [subheading]="'Offline files, local fonts and the GPU you paid for.'" [app]="'Prismatic'" [version]="'3.4'" [platforms]="platforms"></uv-cta-download>
        </div>
        <div data-slot="template-section"><uv-footer-newsletter [brand]="'Prismatic'" [tagline]="'Design things that move.'" [columns]="footer" [note]="'Made in Copenhagen'"></uv-footer-newsletter></div>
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
