import { Component } from '@angular/core'
import { NavbarMega } from './components/uispace/navbar-mega'
import { HeroTerminal } from './components/uispace/hero-terminal'
import { FeaturesList } from './components/uispace/features-list'
import { IntegrationsGrid } from './components/uispace/integrations-grid'
import { BlogFeatured } from './components/uispace/blog-featured'
import { PricingToggle } from './components/uispace/pricing-toggle'
import { CtaBanner } from './components/uispace/cta-banner'
import { FooterColumns } from './components/uispace/footer-columns'
import { LowPolyPlanet } from './components/uispace-pro/low-poly-planet'
import { VoxelText } from './components/uispace-pro/voxel-text'
import { footer, integrations, menus, plans, reasons, showcase, themeStyle } from './content'

// Game engine: Facet, a small fast 3D engine for the web: a low-poly planet turning behind a terminal hero, why it is different, integrations, the showcase, plans and a banner in spinning voxel letters.
@Component({
  selector: 'app-game-engine',
  imports: [NavbarMega, HeroTerminal, FeaturesList, IntegrationsGrid, BlogFeatured, PricingToggle, CtaBanner, FooterColumns, LowPolyPlanet, VoxelText],
  template: `
    <main data-template="game-engine" data-us="" data-us-scheme="dark" data-template-look="guides" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-navbar-mega [brand]="'facet'" [menus]="menus" [links]="['Showcase', 'Pricing']" [cta]="'Get started'"></us-navbar-mega></div>
      <div data-slot="template-section" data-backdrop="low-poly-planet">
        <us-low-poly-planet [speed]="0.5"></us-low-poly-planet>
        <us-hero-terminal [title]="'Ship 3D games that load instantly'" [command]="'npm create facet@latest'" [badge]="'Facet 2.0: compute shaders'" [subtitle]="'A WebGPU engine with an editor inside your dev server. Forty-one kilobytes to a spinning cube.'" [primary]="'Read the docs'"></us-hero-terminal>
      </div>
      <div data-slot="template-section"><us-features-list [heading]="'Small, fast, typed'" [items]="reasons" [subheading]="'An engine that gets out of the way.'" [eyebrow]="'Why Facet'" [button]="'See examples'"></us-features-list></div>
      <div data-slot="template-section"><us-integrations-grid [title]="'Plays well with'" [items]="integrations" [subtitle]="'Your tools, from Blender to Steam.'"></us-integrations-grid></div>
      <div data-slot="template-section"><us-blog-featured [heading]="'Showcase and releases'" [posts]="showcase" [subheading]="'What people are making.'"></us-blog-featured></div>
      <div data-slot="template-section"><us-pricing-toggle [title]="'Open source, with help when you need it'" [plans]="plans" [subtitle]="'The engine is MIT. Studio adds the services.'"></us-pricing-toggle></div>
      <div data-slot="template-section" data-backdrop="voxel-text">
        <us-voxel-text [text]="'FACET'" [speed]="0.6"></us-voxel-text>
        <us-cta-banner [title]="'Jam #32 starts Friday'" [subtitle]="'Theme revealed at 18:00 UTC. Forty-eight hours. Prizes.'" [primary]="'Join the jam'" [secondary]="'Past winners'"></us-cta-banner>
      </div>
      <div data-slot="template-section"><us-footer-columns [brand]="'facet'" [columns]="footer" [tagline]="'3D for the web.'" [legal]="'© 2026 Facet contributors. MIT licensed.'"></us-footer-columns></div>
    </main>
  `,
})
export class GameEnginePage {
  protected readonly footer = footer
  protected readonly integrations = integrations
  protected readonly menus = menus
  protected readonly plans = plans
  protected readonly reasons = reasons
  protected readonly showcase = showcase
  protected readonly themeStyle = themeStyle
}
