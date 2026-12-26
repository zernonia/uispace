// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NavbarMega } from '@registry/angular/navbar-mega'
import { HeroTerminal } from '@registry/angular/hero-terminal'
import { FeaturesList } from '@registry/angular/features-list'
import { IntegrationsGrid } from '@registry/angular/integrations-grid'
import { BlogFeatured } from '@registry/angular/blog-featured'
import { PricingToggle } from '@registry/angular/pricing-toggle'
import { CtaBanner } from '@registry/angular/cta-banner'
import { FooterColumns } from '@registry/angular/footer-columns'
import { LowPolyPlanet } from '@registry-pro/angular/low-poly-planet'
import { VoxelText } from '@registry-pro/angular/voxel-text'
import { footer, integrations, menus, plans, reasons, showcase, themeStyle } from '../template-content/game-engine'

// Game engine: Facet, a small fast 3D engine for the web: a low-poly planet turning behind a terminal hero, why it is different, integrations, the showcase, plans and a banner in spinning voxel letters.
@Component({
  selector: 'demo-game-engine',
  imports: [NavbarMega, HeroTerminal, FeaturesList, IntegrationsGrid, BlogFeatured, PricingToggle, CtaBanner, FooterColumns, LowPolyPlanet, VoxelText],
  template: `
    <div data-slot="template-page">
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
    </div>
  `,
})
export class Example {
  protected readonly footer = footer
  protected readonly integrations = integrations
  protected readonly menus = menus
  protected readonly plans = plans
  protected readonly reasons = reasons
  protected readonly showcase = showcase
  protected readonly themeStyle = themeStyle
}
