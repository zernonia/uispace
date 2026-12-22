<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Indie game studio: Pixel Forge, a four-person game studio: a synthwave terrain hero with a rotating word, games in tabs, flip-card team, open roles, the devlog and a newsletter over a wave of voxels.
  import Navbar from '@registry/svelte/navbar.svelte'
  import HeroRotating from '@registry/svelte/hero-rotating.svelte'
  import FeaturesTabs from '@registry/svelte/features-tabs.svelte'
  import TeamMembers from '@registry/svelte/team-members.svelte'
  import CareersList from '@registry/svelte/careers-list.svelte'
  import BlogFeatured from '@registry/svelte/blog-featured.svelte'
  import FooterNewsletter from '@registry/svelte/footer-newsletter.svelte'
  import SynthTerrain from '@registry-pro/svelte/synth-terrain.svelte'
  import VoxelWave from '@registry/svelte/voxel-wave.svelte'
  import { crew, devlog, footer, games, roles, words, themeStyle } from '../template-content/game-studio'
</script>

<div data-slot="template-page">
  <main data-template="game-studio" data-us-scheme="dark" style={themeStyle}>
    <div data-slot="template-section"><Navbar brand={'PIXEL FORGE'} links={[{ id: 'games', label: 'Games' }, { id: 'devlog', label: 'Devlog' }, { id: 'jobs', label: 'Jobs' }]} value={'games'} cta={'Wishlist Neon Drift'} /></div>
    <div data-slot="template-section" data-backdrop="synth-terrain">
      <SynthTerrain />
      <HeroRotating title={'We make games that are'} words={words} subtitle={'Four people, three games, one very old office in Lisbon. Neon Drift is coming to Steam and Switch in March.'} secondary={'Watch the trailer'} primary={'Wishlist on Steam'} />
    </div>
    <div data-slot="template-section"><FeaturesTabs title={'Our games'} subtitle={'Pick one or let them play.'} items={games} /></div>
    <div data-slot="template-section"><TeamMembers heading={'The whole studio'} subheading={'Tap a card to meet us.'} people={crew} /></div>
    <div data-slot="template-section"><CareersList heading={'Make games with us'} subheading={'Remote-friendly, four-day weeks, no crunch. Ever.'} jobs={roles} /></div>
    <div data-slot="template-section"><BlogFeatured heading={'Devlog'} subheading={'How the games get made, warts and all.'} posts={devlog} /></div>
    <div data-slot="template-section" data-backdrop="voxel-wave">
      <VoxelWave speed={0.7} />
      <FooterNewsletter brand={'Pixel Forge'} tagline={'Small studio, strange games.'} columns={footer} note={'Lisbon, Portugal'} heading={'Get the monthly drop'} text={'New components, blocks and the stories behind them. One email a month.'} />
    </div>
  </main>
</div>
