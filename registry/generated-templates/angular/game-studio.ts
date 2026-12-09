import { Component } from '@angular/core'
import { Navbar } from './components/uiverse/navbar'
import { HeroRotating } from './components/uiverse/hero-rotating'
import { FeaturesTabs } from './components/uiverse/features-tabs'
import { TeamMembers } from './components/uiverse/team-members'
import { CareersList } from './components/uiverse/careers-list'
import { BlogFeatured } from './components/uiverse/blog-featured'
import { FooterNewsletter } from './components/uiverse/footer-newsletter'
import { SynthTerrain } from './components/uiverse-pro/synth-terrain'
import { VoxelWave } from './components/uiverse-pro/voxel-wave'
import { crew, devlog, footer, games, roles, words, themeStyle } from './content'

// Indie game studio: Pixel Forge, a four-person game studio: a synthwave terrain hero with a rotating word, games in tabs, flip-card team, open roles, the devlog and a newsletter over a wave of voxels.
@Component({
  selector: 'app-game-studio',
  imports: [Navbar, HeroRotating, FeaturesTabs, TeamMembers, CareersList, BlogFeatured, FooterNewsletter, SynthTerrain, VoxelWave],
  template: `
    <main data-template="game-studio" data-uv-scheme="dark" [attr.style]="themeStyle">
      <div data-slot="template-section"><uv-navbar [brand]="'PIXEL FORGE'" [links]="[{ id: 'games', label: 'Games' }, { id: 'devlog', label: 'Devlog' }, { id: 'jobs', label: 'Jobs' }]" [value]="'games'" [cta]="'Wishlist Neon Drift'"></uv-navbar></div>
      <div data-slot="template-section" data-backdrop="synth-terrain">
        <uv-synth-terrain></uv-synth-terrain>
        <uv-hero-rotating [title]="'We make games that are'" [words]="words" [subtitle]="'Four people, three games, one very old office in Lisbon. Neon Drift is coming to Steam and Switch in March.'" [secondary]="'Watch the trailer'" [primary]="'Wishlist on Steam'"></uv-hero-rotating>
      </div>
      <div data-slot="template-section"><uv-features-tabs [title]="'Our games'" [subtitle]="'Pick one or let them play.'" [items]="games"></uv-features-tabs></div>
      <div data-slot="template-section"><uv-team-members [heading]="'The whole studio'" [subheading]="'Tap a card to meet us.'" [people]="crew"></uv-team-members></div>
      <div data-slot="template-section"><uv-careers-list [heading]="'Make games with us'" [subheading]="'Remote-friendly, four-day weeks, no crunch. Ever.'" [jobs]="roles"></uv-careers-list></div>
      <div data-slot="template-section"><uv-blog-featured [heading]="'Devlog'" [subheading]="'How the games get made, warts and all.'" [posts]="devlog"></uv-blog-featured></div>
      <div data-slot="template-section" data-backdrop="voxel-wave">
        <uv-voxel-wave [speed]="0.7"></uv-voxel-wave>
        <uv-footer-newsletter [brand]="'Pixel Forge'" [tagline]="'Small studio, strange games.'" [columns]="footer" [note]="'Lisbon, Portugal'"></uv-footer-newsletter>
      </div>
    </main>
  `,
})
export class GameStudioPage {
  protected readonly crew = crew
  protected readonly devlog = devlog
  protected readonly footer = footer
  protected readonly games = games
  protected readonly roles = roles
  protected readonly words = words
  protected readonly themeStyle = themeStyle
}
