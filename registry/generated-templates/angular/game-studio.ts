import { Component } from '@angular/core'
import { Navbar } from './components/uispace/navbar'
import { HeroRotating } from './components/uispace/hero-rotating'
import { FeaturesTabs } from './components/uispace/features-tabs'
import { TeamMembers } from './components/uispace/team-members'
import { CareersList } from './components/uispace/careers-list'
import { BlogFeatured } from './components/uispace/blog-featured'
import { FooterNewsletter } from './components/uispace/footer-newsletter'
import { SynthTerrain } from './components/uispace-pro/synth-terrain'
import { VoxelWave } from './components/uispace/voxel-wave'
import { crew, devlog, footer, games, roles, words, themeStyle } from './content'

// Indie game studio: Pixel Forge, a four-person game studio: a synthwave terrain hero with a rotating word, games in tabs, flip-card team, open roles, the devlog and a newsletter over a wave of voxels.
@Component({
  selector: 'app-game-studio',
  imports: [Navbar, HeroRotating, FeaturesTabs, TeamMembers, CareersList, BlogFeatured, FooterNewsletter, SynthTerrain, VoxelWave],
  template: `
    <main data-template="game-studio" data-us-scheme="dark" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-navbar [brand]="'PIXEL FORGE'" [links]="[{ id: 'games', label: 'Games' }, { id: 'devlog', label: 'Devlog' }, { id: 'jobs', label: 'Jobs' }]" [value]="'games'" [cta]="'Wishlist Neon Drift'"></us-navbar></div>
      <div data-slot="template-section" data-backdrop="synth-terrain">
        <us-synth-terrain></us-synth-terrain>
        <us-hero-rotating [title]="'We make games that are'" [words]="words" [subtitle]="'Four people, three games, one very old office in Lisbon. Neon Drift is coming to Steam and Switch in March.'" [secondary]="'Watch the trailer'" [primary]="'Wishlist on Steam'"></us-hero-rotating>
      </div>
      <div data-slot="template-section"><us-features-tabs [title]="'Our games'" [subtitle]="'Pick one or let them play.'" [items]="games"></us-features-tabs></div>
      <div data-slot="template-section"><us-team-members [heading]="'The whole studio'" [subheading]="'Tap a card to meet us.'" [people]="crew"></us-team-members></div>
      <div data-slot="template-section"><us-careers-list [heading]="'Make games with us'" [subheading]="'Remote-friendly, four-day weeks, no crunch. Ever.'" [jobs]="roles"></us-careers-list></div>
      <div data-slot="template-section"><us-blog-featured [heading]="'Devlog'" [subheading]="'How the games get made, warts and all.'" [posts]="devlog"></us-blog-featured></div>
      <div data-slot="template-section" data-backdrop="voxel-wave">
        <us-voxel-wave [speed]="0.7"></us-voxel-wave>
        <us-footer-newsletter [brand]="'Pixel Forge'" [tagline]="'Small studio, strange games.'" [columns]="footer" [note]="'Lisbon, Portugal'" [heading]="'Get the monthly drop'" [text]="'New components, blocks and the stories behind them. One email a month.'"></us-footer-newsletter>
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
