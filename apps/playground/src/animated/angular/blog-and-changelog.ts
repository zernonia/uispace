// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { BlogGrid } from '@registry/angular/blog-grid'
import { ChangelogTimeline } from '@registry/angular/changelog-timeline'
import { CtaEmail } from '@registry/angular/cta-email'
import { FooterColumns } from '@registry/angular/footer-columns'
import { footer, nav, posts, releases, themeStyle } from '../template-content/blog-and-changelog'

// Blog and changelog: Sidequest, a level editor for indie games: a dark violet content hub with the blog and its category filters, a changelog that fills as you scroll and a newsletter sign-up.
@Component({
  selector: 'demo-blog-and-changelog',
  imports: [Navbar, BlogGrid, ChangelogTimeline, CtaEmail, FooterColumns],
  template: `
    <div data-slot="template-page">
      <main data-template="blog-and-changelog" data-us-scheme="dark" data-template-look="guides" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Sidequest'" [links]="nav" [value]="'blog'" [cta]="'Open the editor'"></us-navbar></div>
        <div data-slot="template-section"><us-blog-grid [title]="'Notes from the editor'" [subtitle]="'How we build Sidequest, and what our community builds with it.'" [posts]="posts"></us-blog-grid></div>
        <div data-slot="template-section"><us-changelog-timeline [title]="'Changelog'" [subtitle]="'Every release since the rewrite. Subscribe below to get them by email.'" [items]="releases"></us-changelog-timeline></div>
        <div data-slot="template-section"><us-cta-email [title]="'One email per release'" [subtitle]="'Patch notes and the best levels of the month. Nothing else.'" [placeholder]="'player@one.com'" [button]="'Subscribe'"></us-cta-email></div>
        <div data-slot="template-section"><us-footer-columns [brand]="'Sidequest'" [tagline]="'A level editor for people who finish games.'" [columns]="footer" [legal]="'© 2026 Sidequest Games AB'"></us-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly posts = posts
  protected readonly releases = releases
  protected readonly themeStyle = themeStyle
}
