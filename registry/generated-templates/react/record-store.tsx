import type { CSSProperties } from 'react'
import { Navbar } from './components/uispace/navbar'
import { HeroRotating } from './components/uispace/hero-rotating'
import { ProductGrid } from './components/uispace/product-grid'
import { PodcastEpisodes } from './components/uispace/podcast-episodes'
import { EventsList } from './components/uispace/events-list'
import { CtaBanner } from './components/uispace/cta-banner'
import { TestimonialsMarquee } from './components/uispace/testimonials-marquee'
import { FooterNewsletter } from './components/uispace/footer-newsletter'
import { DitherGradient } from './components/uispace-pro/dither-gradient'
import { VinylPlayer } from './components/uispace-pro/vinyl-player'
import { footer, gigs, nav, records, sessions, voices, words, theme } from './content'

// Record store: Groove, an independent record shop: a dithered gradient behind a rotating genre, the new arrivals, Sunday listening sessions, in-store gigs, a banner with a record spinning behind it and the regulars.
export function RecordStorePage() {
  return (
    <main data-template="record-store" data-us="" data-us-scheme="dark" style={theme as CSSProperties}>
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
  )
}
