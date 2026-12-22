<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Record store: Groove, an independent record shop: a dithered gradient behind a rotating genre, the new arrivals, Sunday listening sessions, in-store gigs, a banner with a record spinning behind it and the regulars.
  import Navbar from '@registry/svelte/navbar.svelte'
  import HeroRotating from '@registry/svelte/hero-rotating.svelte'
  import ProductGrid from '@registry/svelte/product-grid.svelte'
  import PodcastEpisodes from '@registry/svelte/podcast-episodes.svelte'
  import EventsList from '@registry/svelte/events-list.svelte'
  import CtaBanner from '@registry/svelte/cta-banner.svelte'
  import TestimonialsMarquee from '@registry/svelte/testimonials-marquee.svelte'
  import FooterNewsletter from '@registry/svelte/footer-newsletter.svelte'
  import DitherGradient from '@registry-pro/svelte/dither-gradient.svelte'
  import VinylPlayer from '@registry-pro/svelte/vinyl-player.svelte'
  import { footer, gigs, nav, records, sessions, voices, words, themeStyle } from '../template-content/record-store'
</script>

<div data-slot="template-page">
  <main data-template="record-store" data-us-scheme="dark" style={themeStyle}>
    <div data-slot="template-section"><Navbar brand={'Groove'} links={nav} value={'records'} cta={'Sell us records'} /></div>
    <div data-slot="template-section" data-backdrop="dither-gradient">
      <DitherGradient speed={0.5} />
      <HeroRotating title={'Thirty thousand records of'} words={words} subtitle={'An independent record shop in Leeds since 1994: new and second-hand vinyl, staff picks and gigs in the back room.'} secondary={'This week’s gig'} primary={'Shop new arrivals'} />
    </div>
    <div data-slot="template-section"><ProductGrid heading={'New in this week'} subheading={'Picked by the people behind the counter.'} items={records} currency={'GBP'} /></div>
    <div data-slot="template-section"><PodcastEpisodes show={'Sunday sessions'} heading={'From the back room'} episodes={sessions} /></div>
    <div data-slot="template-section"><EventsList heading={'In-store'} subheading={'Gigs, fairs and a listening club.'} events={gigs} /></div>
    <div data-slot="template-section" data-backdrop="vinyl-player">
      <VinylPlayer speed={0.6} />
      <CtaBanner title={'Drop the needle'} subtitle={'Bring a stack of records you are done with; leave with credit and something new.'} primary={'Sell us records'} secondary={'Opening hours'} />
    </div>
    <div data-slot="template-section"><TestimonialsMarquee title={'Regulars'} items={voices} /></div>
    <div data-slot="template-section"><FooterNewsletter brand={'Groove'} tagline={'Records since 1994.'} columns={footer} note={'Call Lane, Leeds'} heading={'Get the monthly drop'} text={'New components, blocks and the stories behind them. One email a month.'} /></div>
  </main>
</div>
