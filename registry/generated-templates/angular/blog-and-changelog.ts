import { Component } from '@angular/core'
import { Navbar } from './components/uiverse/navbar'
import { BlogGrid } from './components/uiverse/blog-grid'
import { ChangelogTimeline } from './components/uiverse/changelog-timeline'
import { CtaEmail } from './components/uiverse/cta-email'
import { FooterColumns } from './components/uiverse/footer-columns'
import { footerColumns, navLinks, posts, releases } from './content'

// Blog and changelog: A content hub: the blog with category filters, a changelog that fills as you scroll, a newsletter sign-up and the footer.
@Component({
  selector: 'app-blog-and-changelog',
  imports: [Navbar, BlogGrid, ChangelogTimeline, CtaEmail, FooterColumns],
  template: `
    <main>
      <uv-navbar [brand]="'Acme'" [links]="navLinks" [value]="'product'" [cta]="'Get started'"></uv-navbar>
      <uv-blog-grid [title]="'From the blog'" [subtitle]="'Notes on motion, physics and shipping components to six frameworks.'" [posts]="posts"></uv-blog-grid>
      <uv-changelog-timeline [title]="'Changelog'" [subtitle]="'New components, fixes and improvements, every week.'" [items]="releases"></uv-changelog-timeline>
      <uv-cta-email [title]="'Be first to try uiverse Pro'" [subtitle]="'New WebGL scenes and blocks every month. No spam, unsubscribe any time.'"></uv-cta-email>
      <uv-footer-columns [brand]="'Acme'" [tagline]="'Interfaces that move the way people expect.'" [columns]="footerColumns" [legal]="'© 2026 Acme Inc. All rights reserved.'"></uv-footer-columns>
    </main>
  `,
})
export class BlogAndChangelogPage {
  protected readonly footerColumns = footerColumns
  protected readonly navLinks = navLinks
  protected readonly posts = posts
  protected readonly releases = releases
}
