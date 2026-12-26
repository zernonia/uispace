import type { CSSProperties } from 'react'
import { Navbar } from './components/uispace/navbar'
import { BlogFeatured } from './components/uispace/blog-featured'
import { BlogGrid } from './components/uispace/blog-grid'
import { ChangelogTimeline } from './components/uispace/changelog-timeline'
import { CtaEmail } from './components/uispace/cta-email'
import { FooterColumns } from './components/uispace/footer-columns'
import { footer, lead, nav, posts, releases, theme } from './content'

// Blog and changelog: Sidequest, a level editor for indie games: a dark violet content hub with a lead story, a filtered grid whose covers are little pixel levels, a changelog that fills as you scroll and one email per release.
export function BlogAndChangelogPage() {
  return (
    <main data-template="blog-and-changelog" data-us="" data-us-scheme="dark" data-template-look="guides" style={theme as CSSProperties}>
      <div data-slot="template-section"><Navbar brand={'Sidequest'} links={nav} value={'blog'} cta={'Open the editor'} /></div>
      <div data-slot="template-section"><BlogFeatured heading={'Notes from the editor'} posts={lead} subheading={'How we build Sidequest, and what people build with it.'} /></div>
      <div data-slot="template-section"><BlogGrid title={'More to read'} posts={posts} /></div>
      <div data-slot="template-section"><ChangelogTimeline title={'Changelog'} items={releases} subtitle={'Every release since the rewrite. Subscribe below to get them by email.'} /></div>
      <div data-slot="template-section"><CtaEmail title={'One email per release'} subtitle={'Patch notes and the best levels of the month. Nothing else.'} placeholder={'player@one.com'} button={'Subscribe'} /></div>
      <div data-slot="template-section"><FooterColumns brand={'Sidequest'} columns={footer} tagline={'A level editor for people who finish games.'} legal={'© 2026 Sidequest Games AB'} /></div>
    </main>
  )
}
