<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Blog and changelog: Sidequest, a level editor for indie games: a dark violet content hub with the blog and its category filters, a changelog that fills as you scroll and a newsletter sign-up.
  import Navbar from '@registry/svelte/navbar.svelte'
  import BlogGrid from '@registry/svelte/blog-grid.svelte'
  import ChangelogTimeline from '@registry/svelte/changelog-timeline.svelte'
  import CtaEmail from '@registry/svelte/cta-email.svelte'
  import FooterColumns from '@registry/svelte/footer-columns.svelte'
  import { footer, nav, posts, releases, themeStyle } from '../template-content/blog-and-changelog'
</script>

<div data-slot="template-page">
  <main data-template="blog-and-changelog" data-uv-scheme="dark" data-template-look="guides" style={themeStyle}>
    <div data-slot="template-section"><Navbar brand={'Sidequest'} links={nav} value={'blog'} cta={'Open the editor'} /></div>
    <div data-slot="template-section"><BlogGrid title={'Notes from the editor'} subtitle={'How we build Sidequest, and what our community builds with it.'} posts={posts} /></div>
    <div data-slot="template-section"><ChangelogTimeline title={'Changelog'} subtitle={'Every release since the rewrite. Subscribe below to get them by email.'} items={releases} /></div>
    <div data-slot="template-section"><CtaEmail title={'One email per release'} subtitle={'Patch notes and the best levels of the month. Nothing else.'} placeholder={'player@one.com'} button={'Subscribe'} /></div>
    <div data-slot="template-section"><FooterColumns brand={'Sidequest'} tagline={'A level editor for people who finish games.'} columns={footer} legal={'© 2026 Sidequest Games AB'} /></div>
  </main>
</div>
