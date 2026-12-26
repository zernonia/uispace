// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Navbar } from '@registry/solid/navbar'
import { HeroRotating } from '@registry/solid/hero-rotating'
import { ProductGrid } from '@registry/solid/product-grid'
import { PodcastEpisodes } from '@registry/solid/podcast-episodes'
import { EventsList } from '@registry/solid/events-list'
import { CtaBanner } from '@registry/solid/cta-banner'
import { TestimonialsMarquee } from '@registry/solid/testimonials-marquee'
import { FooterNewsletter } from '@registry/solid/footer-newsletter'
import { DitherGradient } from '@registry-pro/solid/dither-gradient'
import { VinylPlayer } from '@registry-pro/solid/vinyl-player'
import { footer, gigs, nav, records, sessions, voices, words, theme } from '../template-content/record-store'

// Record store: Groove, an independent record shop: a dithered gradient behind a rotating genre, the new arrivals, Sunday listening sessions, in-store gigs, a banner with a record spinning behind it and the regulars.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="record-store" data-us="" data-us-scheme="dark" style={theme}>
        <div data-slot="template-section"><Navbar brand={'Groove'} links={nav} value={'records'} cta={'Sell us records'} /></div>
        <div data-slot="template-section" data-backdrop="dither-gradient">
          <DitherGradient speed={0.5} />
          <HeroRotating title={'Thirty thousand records of'} words={words} subtitle={'An independent record shop in Leeds since 1994: new and second-hand vinyl, staff picks and gigs in the back room.'} primary={'Shop new arrivals'} secondary={'This week’s gig'} />
        </div>
        <div data-slot="template-section"><ProductGrid heading={'New in this week'} items={records} subheading={'Picked by the people behind the counter.'} currency={'GBP'} /></div>
        <div data-slot="template-section"><PodcastEpisodes show={'Sunday sessions'} episodes={sessions} heading={'From the back room'} /></div>
        <div data-slot="template-section"><EventsList heading={'In-store'} events={gigs} subheading={'Gigs, fairs and a listening club.'} /></div>
        <div data-slot="template-section" data-backdrop="vinyl-player">
          <VinylPlayer speed={0.6} />
          <CtaBanner title={'Drop the needle'} subtitle={'Bring a stack of records you are done with; leave with credit and something new.'} primary={'Sell us records'} secondary={'Opening hours'} />
        </div>
        <div data-slot="template-section"><TestimonialsMarquee title={'Regulars'} items={voices} /></div>
        <div data-slot="template-section"><FooterNewsletter brand={'Groove'} columns={footer} tagline={'Records since 1994.'} note={'Call Lane, Leeds'} /></div>
      </main>
    </div>
  )
}
