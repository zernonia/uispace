import { Component } from '@angular/core'
import { NavbarMega } from './components/uiverse/navbar-mega'
import { HeroCentered } from './components/uiverse/hero-centered'
import { LogosMarquee } from './components/uiverse/logos-marquee'
import { FeaturesBento } from './components/uiverse/features-bento'
import { FeaturesScroll } from './components/uiverse/features-scroll'
import { TestimonialsMarquee } from './components/uiverse/testimonials-marquee'
import { PricingToggle } from './components/uiverse/pricing-toggle'
import { CtaDownload } from './components/uiverse/cta-download'
import { FooterNewsletter } from './components/uiverse/footer-newsletter'
import { IridescentKnot } from './components/uiverse-pro/iridescent-knot'
import { GradientMesh } from './components/uiverse-pro/gradient-mesh'
import { footer, menus, plans, platforms, story, studios, tiles, voices, themeStyle } from './content'

// Design tool: Prismatic, design for motion and 3D: an iridescent knot turning behind the hero, studios, a bento, the workflow told as you scroll, designers’ words, plans and a download over a gradient mesh.
@Component({
  selector: 'app-design-tool',
  imports: [NavbarMega, HeroCentered, LogosMarquee, FeaturesBento, FeaturesScroll, TestimonialsMarquee, PricingToggle, CtaDownload, FooterNewsletter, IridescentKnot, GradientMesh],
  template: `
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
  `,
})
export class DesignToolPage {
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
