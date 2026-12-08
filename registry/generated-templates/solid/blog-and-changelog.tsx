import { Navbar } from './components/uiverse/navbar'
import { BlogGrid } from './components/uiverse/blog-grid'
import { ChangelogTimeline } from './components/uiverse/changelog-timeline'
import { CtaEmail } from './components/uiverse/cta-email'
import { FooterColumns } from './components/uiverse/footer-columns'
import { footerColumns, navLinks, posts, releases } from './content'

// Blog and changelog: A content hub: the blog with category filters, a changelog that fills as you scroll, a newsletter sign-up and the footer.
export function BlogAndChangelogPage() {
  return (
    <main>
      <Navbar brand={'Acme'} links={navLinks} value={'product'} cta={'Get started'} />
      <BlogGrid title={'From the blog'} subtitle={'Notes on motion, physics and shipping components to six frameworks.'} posts={posts} />
      <ChangelogTimeline title={'Changelog'} subtitle={'New components, fixes and improvements, every week.'} items={releases} />
      <CtaEmail title={'Be first to try uiverse Pro'} subtitle={'New WebGL scenes and blocks every month. No spam, unsubscribe any time.'} />
      <FooterColumns brand={'Acme'} tagline={'Interfaces that move the way people expect.'} columns={footerColumns} legal={'© 2026 Acme Inc. All rights reserved.'} />
    </main>
  )
}
