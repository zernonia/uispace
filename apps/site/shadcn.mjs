// uispace as shadcn registries, one per CLI that reads them:
//   React   shadcn         <site>/r/{name}.json
//   Vue     shadcn-vue     <site>/r/shadcn-vue/{name}.json
//   Svelte  shadcn-svelte  <site>/r/shadcn-svelte/{name}.json
// each with a registry.json index beside its items. Every item depends on `theme`, which installs
// @uispace/theme and adds its @import to the project's CSS, so one `add` gives a working
// component. Files land in <components alias>/uispace/, apart from the project's shadcn ui files
// (uispace has its own badge, card, skeleton…). Solid, Angular and Web Components have no shadcn
// CLI; they wait for uispace's own.
import { writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

export const SHADCN = {
  // Where a file goes, per CLI: shadcn maps `@components/` to the project's components alias;
  // shadcn-svelte resolves a plain path inside the components alias. shadcn-vue joins a target to
  // the project root (only special-casing src/), which misses Nuxt 4's app/: so Vue files carry no
  // target, and shadcn-vue puts them in the components alias under the folders after the root the
  // files share (registry/uispace, also for a template installed with its blocks), which is
  // components/uispace/… in Vite, Nuxt 3 and Nuxt 4 alike. `themeType`: shadcn-svelte can't
  // install `registry:item` yet.
  react: { cli: 'shadcn', dir: '', schema: 'https://ui.shadcn.com/schema', ext: 'tsx', page: 'Page.tsx', alias: '@/components', target: 'components/uispace', base: '@components/uispace', themeType: 'registry:item' },
  vue: { cli: 'shadcn-vue', dir: 'shadcn-vue', schema: 'https://shadcn-vue.com/schema', ext: 'vue', page: 'Page.vue', alias: '@/components', target: 'components/uispace', base: null, themeType: 'registry:item' },
  svelte: { cli: 'shadcn-svelte', dir: 'shadcn-svelte', schema: 'https://shadcn-svelte.com/schema', ext: 'svelte', page: 'Page.svelte', alias: '$lib/components', target: 'lib/components/uispace', base: 'uispace', themeType: 'registry:lib' },
}

/** The URL of an item in a framework's registry. */
export const itemUrl = (site, fw, name) => `${site}/r/${SHADCN[fw].dir ? `${SHADCN[fw].dir}/` : ''}${name}.json`

/** The registry's URL template, for components.json "registries". */
export const registryTemplate = (site, fw) => itemUrl(site, fw, '{name}')

/** The packages an item installs: the same list as its docs page's Installation (docs.mjs, so a
 *  tile map brings maplibre-gl here too), less the theme, which comes in as the theme item. UI SDK's
 *  core goes along with uispace's (its peer). */
function dependencies(c, fw, docs) {
  const listed = docs[c.slug]?.install?.[fw] ?? []
  return [...new Set([...listed.filter((p) => p !== '@uispace/theme'), '@ui-sdk/core'])]
}

const typeOf = (c) => (c.kind === 'block' || c.kind === 'template' ? 'registry:block' : 'registry:ui')

/**
 * Write the three registries.
 * @param catalog the site catalog
 * @param read (fw, entry) => { files: [{ name, content }] } | null: the files a framework's item
 *   installs, named relative to the uispace folder (e.g. "number-ticker.tsx").
 */
export function buildShadcn(catalog, docs, out, site, read) {
  let count = 0
  const slugs = new Set(catalog.filter((c) => !c.pro).map((c) => c.slug))
  for (const [fw, cfg] of Object.entries(SHADCN)) {
    const dir = join(out, 'r', cfg.dir)
    mkdirSync(dir, { recursive: true })
    const theme = {
      $schema: `${cfg.schema}/registry-item.json`,
      name: 'theme',
      type: cfg.themeType,
      title: 'uispace theme',
      description: 'The soft, tactile uispace theme with spring motion, kept inside uispace components so your own shadcn components stay as they are. Adds @uispace/theme and imports it in your CSS.',
      dependencies: ['@uispace/theme', '@ui-sdk/core'],
      // The scoped theme: a shadcn project's own components use the same data-slot names.
      css: { '@import "@uispace/theme/scoped"': {} },
      docs: `uispace components go in components/uispace/. Usage and props for each: ${site}`,
    }
    const items = [theme]
    for (const c of catalog) {
      if (c.pro || !docs[c.slug]) continue
      const got = read(fw, c)
      if (!got) continue
      // The uispace components its files import (a template's blocks and scenes).
      const uses = usesOf(got.files.map((f) => f.content), c.slug, slugs)
      const deps = [itemUrl(site, fw, 'theme'), ...uses.map((n) => itemUrl(site, fw, n))]
      items.push({
        $schema: `${cfg.schema}/registry-item.json`,
        name: c.slug,
        type: typeOf(c),
        title: c.title,
        description: c.description,
        dependencies: dependencies(c, fw, docs),
        registryDependencies: deps,
        files: got.files.map((f) => ({
          path: `registry/uispace/${f.name}`,
          content: f.content,
          type: 'registry:component',
          ...(cfg.base ? { target: `${cfg.base}/${f.name}` } : {}),
        })),
        categories: [c.kind, ...(c.category ? [c.category.toLowerCase()] : [])],
        meta: { docs: `${site}/c/${c.slug}/` },
        ...(c.kind === 'primitive' ? { docs: `This installs the packages: use the parts as on ${site}/c/${c.slug}/. The scoped theme styles them inside any element with data-us; give a popup its own.` } : {}),
      })
    }
    for (const item of items) writeFileSync(join(dir, `${item.name}.json`), JSON.stringify(item, null, 2))
    // The index: every item, without file contents.
    writeFileSync(join(dir, 'registry.json'), JSON.stringify({
      $schema: `${cfg.schema}/registry.json`,
      name: 'uispace',
      homepage: site,
      items: items.map(({ $schema, files, ...rest }) => ({ ...rest, ...(files ? { files: files.map(({ content, ...f }) => f) } : {}) })),
    }, null, 2))
    count += items.length
  }
  return count
}

/** A template's page imports its blocks from beside it. Installed, the page sits in
 *  uispace/templates/<slug>/ and the blocks two folders up, so the imports are relative and work
 *  whatever the project's aliases are (SvelteKit has moved from $lib to #lib, for one). */
/** The other uispace components an item's files import: by ./components/uispace/<name> (a page)
 *  or by a relative ./<name> or ../../<name> (a block's own siblings, a template's blocks once
 *  aliased), with or without an extension. Only real catalogue slugs count, so an item's own
 *  parts (tour-context) and a template's content file stay out. */
export function usesOf(contents, slug, slugs) {
  const names = new Set()
  for (const text of contents)
    for (const m of text.matchAll(/['"](?:\.{1,2}\/)+(?:components\/uispace\/)?([\w-]+?)(?:\.(?:svelte|vue|tsx?|jsx?))?['"]/g)) names.add(m[1])
  return [...names].filter((n) => n !== slug && slugs.has(n))
}

export function aliasBlocks(source) {
  return source.replace(/(['"])\.\/components\/uispace\//g, '$1../../')
}
