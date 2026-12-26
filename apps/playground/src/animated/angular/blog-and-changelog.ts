// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { BlogFeatured } from '@registry/angular/blog-featured'
import { BlogGrid } from '@registry/angular/blog-grid'
import { ChangelogTimeline } from '@registry/angular/changelog-timeline'
import { CtaEmail } from '@registry/angular/cta-email'
import { FooterColumns } from '@registry/angular/footer-columns'
import { footer, lead, nav, posts, releases, themeStyle } from '../template-content/blog-and-changelog'

// Blog and changelog: Sidequest, a level editor for indie games: a dark violet content hub with a lead story, a filtered grid whose covers are little pixel levels, a changelog that fills as you scroll and one email per release.
@Component({
  selector: 'demo-blog-and-changelog',
  imports: [Navbar, BlogFeatured, BlogGrid, ChangelogTimeline, CtaEmail, FooterColumns],
  template: `
    <div data-slot="template-page">
      <main data-template="blog-and-changelog" data-us="" data-us-scheme="dark" data-template-look="guides" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Sidequest'" [links]="nav" [value]="'blog'" [cta]="'Open the editor'"></us-navbar></div>
        <div data-slot="template-section"><us-blog-featured [heading]="'Notes from the editor'" [posts]="lead" [subheading]="'How we build Sidequest, and what people build with it.'"></us-blog-featured></div>
        <div data-slot="template-section"><us-blog-grid [title]="'More to read'" [posts]="posts"></us-blog-grid></div>
        <div data-slot="template-section"><us-changelog-timeline [title]="'Changelog'" [items]="releases" [subtitle]="'Every release since the rewrite. Subscribe below to get them by email.'"></us-changelog-timeline></div>
        <div data-slot="template-section"><us-cta-email [title]="'One email per release'" [subtitle]="'Patch notes and the best levels of the month. Nothing else.'" [placeholder]="'player@one.com'" [button]="'Subscribe'"></us-cta-email></div>
        <div data-slot="template-section"><us-footer-columns [brand]="'Sidequest'" [columns]="footer" [tagline]="'A level editor for people who finish games.'" [legal]="'© 2026 Sidequest Games AB'"></us-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly footer = footer
  protected readonly lead = lead
  protected readonly nav = nav
  protected readonly posts = posts
  protected readonly releases = releases
  protected readonly themeStyle = themeStyle
}
