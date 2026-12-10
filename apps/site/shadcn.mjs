// uiverse as shadcn registries, one per CLI that reads them:
//   React   shadcn         <site>/r/{name}.json
//   Vue     shadcn-vue     <site>/r/shadcn-vue/{name}.json
//   Svelte  shadcn-svelte  <site>/r/shadcn-svelte/{name}.json
// each with a registry.json index beside its items. Every item depends on `theme`, which installs
// @uiverse/theme and adds its @import to the project's CSS, so one `add` gives a working
// component. Files land in <components alias>/uiverse/, apart from the project's shadcn ui files
// (uiverse has its own badge, card, skeleton…). Solid, Angular and Web Components have no shadcn
// CLI; they wait for uiverse's own.
import { writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

export const SHADCN = {
  // Where a file goes, per CLI: shadcn maps `@components/` to the project's components alias;
  // shadcn-vue resolves a plain path inside src/ when there is one; shadcn-svelte resolves it
  // inside the components alias. `themeType`: shadcn-svelte can't install `registry:item` yet.
  react: { cli: 'shadcn', dir: '', schema: 'https://ui.shadcn.com/schema', ext: 'tsx', page: 'Page.tsx', alias: '@/components', target: 'components/uiverse', base: '@components/uiverse', themeType: 'registry:item' },
  vue: { cli: 'shadcn-vue', dir: 'shadcn-vue', schema: 'https://shadcn-vue.com/schema', ext: 'vue', page: 'Page.vue', alias: '@/components', target: 'components/uiverse', base: 'components/uiverse', themeType: 'registry:item' },
  svelte: { cli: 'shadcn-svelte', dir: 'shadcn-svelte', schema: 'https://shadcn-svelte.com/schema', ext: 'svelte', page: 'Page.svelte', alias: '$lib/components', target: 'lib/components/uiverse', base: 'uiverse', themeType: 'registry:lib' },
}

/** The URL of an item in a framework's registry. */
export const itemUrl = (site, fw, name) => `${site}/r/${SHADCN[fw].dir ? `${SHADCN[fw].dir}/` : ''}${name}.json`

/** The registry's URL template, for components.json "registries". */
export const registryTemplate = (site, fw) => itemUrl(site, fw, '{name}')

const PRIMITIVE_PKG = { react: '@ui-sdk/react', vue: '@ui-sdk/vue', svelte: '@ui-sdk/svelte' }

function dependencies(c, fw) {
  if (c.kind === 'primitive') return [PRIMITIVE_PKG[fw], '@ui-sdk/core']
  const scene = c.kind === 'three' || c.kind === 'webgl'
  return ['@uiverse/core', '@ui-sdk/core', 'animejs', ...(scene ? ['@uiverse/scenes', 'three'] : [])]
}

const typeOf = (c) => (c.kind === 'block' || c.kind === 'template' ? 'registry:block' : 'registry:ui')

/**
 * Write the three registries.
 * @param catalog the site catalog
 * @param read (fw, entry) => { files: [{ name, content }] } | null: the files a framework's item
 *   installs, named relative to the uiverse folder (e.g. "number-ticker.tsx").
 */
export function buildShadcn(catalog, docs, out, site, read) {
  let count = 0
  for (const [fw, cfg] of Object.entries(SHADCN)) {
    const dir = join(out, 'r', cfg.dir)
    mkdirSync(dir, { recursive: true })
    const theme = {
      $schema: `${cfg.schema}/registry-item.json`,
      name: 'theme',
      type: cfg.themeType,
      title: 'uiverse theme',
      description: 'The soft, tactile uiverse theme with spring motion, for uiverse and UI SDK components. Adds @uiverse/theme and imports it in your CSS.',
      dependencies: ['@uiverse/theme', '@ui-sdk/core'],
      css: { '@import "@uiverse/theme"': {} },
      docs: `uiverse components go in components/uiverse/. Usage and props for each: ${site}`,
    }
    const items = [theme]
    for (const c of catalog) {
      if (c.pro || !docs[c.slug]) continue
      const got = read(fw, c)
      if (!got) continue
      // The uiverse components its files import (a template's blocks and scenes).
      const uses = [...new Set(got.files.flatMap((f) => [...f.content.matchAll(/components\/uiverse\/([\w-]+)/g)].map((m) => m[1])))].filter((n) => n !== c.slug)
      const deps = [itemUrl(site, fw, 'theme'), ...uses.map((n) => itemUrl(site, fw, n))]
      items.push({
        $schema: `${cfg.schema}/registry-item.json`,
        name: c.slug,
        type: typeOf(c),
        title: c.title,
        description: c.description,
        dependencies: dependencies(c, fw),
        registryDependencies: deps,
        files: got.files.map((f) => ({
          path: `registry/uiverse/${f.name}`,
          content: f.content,
          type: 'registry:component',
          target: `${cfg.base}/${f.name}`,
        })),
        categories: [c.kind, ...(c.category ? [c.category.toLowerCase()] : [])],
        meta: { docs: `${site}/c/${c.slug}/` },
      })
    }
    for (const item of items) writeFileSync(join(dir, `${item.name}.json`), JSON.stringify(item, null, 2))
    // The index: every item, without file contents.
    writeFileSync(join(dir, 'registry.json'), JSON.stringify({
      $schema: `${cfg.schema}/registry.json`,
      name: 'uiverse',
      homepage: site,
      items: items.map(({ $schema, files, ...rest }) => ({ ...rest, ...(files ? { files: files.map(({ content, ...f }) => f) } : {}) })),
    }, null, 2))
    count += items.length
  }
  return count
}

/** A template's page imports its blocks from beside it. Installed, the page sits in
 *  uiverse/templates/<slug>/ and the blocks two folders up, so the imports are relative and work
 *  whatever the project's aliases are (SvelteKit has moved from $lib to #lib, for one). */
export function aliasBlocks(source) {
  return source.replace(/(['"])\.\/components\/uiverse\//g, '$1../../')
}
