// Docs and the agent skill inside @uispace/core, for the version that was installed: an agent
// working in a project reads node_modules/@uispace/core/docs instead of guessing from memory or
// fetching a site that has moved on. Runs at the end of `pnpm build`.
//
// They ship once, in core: every other package depends on core, so it is always installed beside
// them, and a copy in each would add a megabyte to every package. The others get docs/README.md,
// which points to core's.
//
//   docs/README.md       what's here
//   docs/llms.txt        the index agents look for: every component, one line each
//   docs/components.md   every component's page (props, events, slots, keys, usage) in one file
//   docs/agents.md       the agent bridge and WebMCP
//   docs/functions.md    the plain functions: core, maps, scenes and sound
//   skills/uispace/      the skill, with its references
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { buildCatalog } from '../apps/site/catalog.mjs'
import { buildDocs } from '../apps/site/docs.mjs'
import coreFns from '../registry/docs/core-functions.mjs'
import mapFns from '../registry/docs/map-functions.mjs'
import sceneFns from '../registry/docs/scene-functions.mjs'
import soundFns from '../registry/docs/sound-functions.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const SITE = 'https://uispace.dev'
const POINTERS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web']

const catalog = await buildCatalog()
const docs = await buildDocs(catalog)
const items = catalog.filter((c) => !c.pro && docs[c.slug]?.markdown)
const version = JSON.parse(readFileSync(join(ROOT, 'packages/core/package.json'), 'utf8')).version
const anchor = (c) => c.slug

const agents = `<!-- uispace Agents docs, as one file. -->\n\n${readFileSync(join(ROOT, 'skills/uispace/references/agent-ready.md'), 'utf8')}`
const components = `<!-- Every uispace component's page, as one file (uispace ${version}). Find one by its heading: "# <Title>" preceded by <a id="<slug>">. -->\n\n${items.map((c) => `<a id="${anchor(c)}"></a>\n\n${docs[c.slug].markdown.trim()}\n`).join('\n---\n\n')}`
const example = (name) => readFileSync(join(ROOT, `apps/playground/src/own/${name}.ts`), 'utf8').trimEnd()
const code = (text) => `\`\`\`ts\n${text}\n\`\`\``
const functions = `<!-- The functions uispace is made of, as one file (uispace ${version}). -->\n\n` + [
  ['Core functions', '@uispace/core', coreFns], ['Map functions', '@uispace/maps', mapFns], ['Scene functions', '@uispace/scenes', sceneFns], ['Sound functions', '@uispace/sound', soundFns],
].map(([title, pkg, groups]) => `# ${title}\n\nFrom \`${pkg}\`. A component's own functions and its controller are in components.md.\n\n${groups.map((g) => [
  `## ${g.title}`, g.text, g.file && code(example(g.file)), g.table && `| Name | What it is |\n| --- | --- |\n${g.table.map((r) => `| ${r.join(' | ')} |`).join('\n')}`,
  ...g.items.map((f) => `### ${f.name}\n\n\`${f.sig}\`\n\n${f.text}\n\n${code(f.code ?? example(f.file))}`),
].filter(Boolean).join('\n\n')).join('\n\n')}`).join('\n\n').replace(/\]\(\//g, `](${SITE}/`) + '\n'
const KIND = { primitive: 'Primitives', ui: 'UI components', animated: 'Motion', chart: 'Charts', map: 'Maps', block: 'Blocks', template: 'Templates', three: 'Three.js', webgl: 'WebGL' }
const groups = Object.entries(KIND).map(([kind, title]) => [title, items.filter((c) => c.kind === kind)]).filter(([, list]) => list.length)
const llms = `# uispace ${version}

> Every component, every framework: primitives, UI components, blocks, charts, maps and page templates for React, Vue, Svelte, Solid, Angular and Web Components. Each one is a small framework file (the adapter) over a framework-free controller in \`@uispace/core\`, styled by \`@uispace/theme\`.

These are the docs for the installed version. The site has the same pages for the latest one: ${SITE}/llms.txt

## Start here

- [Every component, in one file](./components.md): props, events, slots, keyboard map and usage.
- [Functions](./functions.md): what components are made of, for one of your own: controllers, springs, gestures, chart scales, maps, scenes and sound.
- [Agents](./agents.md): the agent bridge (\`createAgent\`), its tools and WebMCP.
- [The uispace skill](../skills/uispace/SKILL.md): how to find, add and restyle a component, step by step.

## Install a component

uispace is a shadcn registry. React: add \`"registries": { "@uispace": "${SITE}/r/{name}.json" }\` to components.json, then \`npx shadcn@latest add @uispace/<slug>\`. Vue: \`${SITE}/r/shadcn-vue/{name}.json\` with \`npx shadcn-vue@latest add @uispace/<slug>\`. Svelte: \`npx shadcn-svelte@latest add ${SITE}/r/shadcn-svelte/<slug>.json\`. Solid, Angular and Web Components: write the files from \`${SITE}/r/<framework>/<slug>.json\` into \`components/uispace/\`.

${groups.map(([title, list]) => `## ${title}\n\n${list.map((c) => `- [${c.title}](./components.md#${anchor(c)}): ${c.description}`).join('\n')}`).join('\n\n')}
`
const readme = `# @uispace/core docs

The uispace docs as Markdown, for the release this package came from (${version}). Every \`@uispace/*\` package depends on \`@uispace/core\`, so these are the docs for all of them.

- [llms.txt](./llms.txt): the index, under the name agents look for. ${items.length} components, one line each.
- [components.md](./components.md): every component's page in one file.
- [functions.md](./functions.md): the functions components are made of.
- [agents.md](./agents.md): the agent bridge and WebMCP.

## Skills

- [uispace](../skills/uispace/SKILL.md): finds, adds and restyles uispace components, and makes an interface agent-ready.
- [uispace-polish](../skills/uispace-polish/SKILL.md): measures a running page for what feels unfinished, then fixes it. Works on any app.
- [uispace-css](../skills/uispace-css/SKILL.md): says why a style isn't applied, fixes the cause and proves that nothing else changed. Works on any app.
- [uispace-port](../skills/uispace-port/SKILL.md): moves a component to another framework and runs the same checks on both.
`
const pointer = (pkg) => `# @uispace/${pkg} docs

The uispace docs ship once, in \`@uispace/core\` (a dependency of this package), for the same release (${version}):

- \`node_modules/@uispace/core/docs/llms.txt\`: the index, every component in one line.
- \`node_modules/@uispace/core/docs/components.md\`: every component's page (props, events, slots, keys, usage).
- \`node_modules/@uispace/core/docs/functions.md\`: the functions components are made of.
- \`node_modules/@uispace/core/docs/agents.md\`: the agent bridge and WebMCP.
- \`node_modules/@uispace/core/skills/uispace/SKILL.md\`: the agent skill.

The same pages for the latest release: ${SITE}/llms.txt
`

const fresh = (dir) => {
  rmSync(join(dir, 'docs'), { recursive: true, force: true })
  rmSync(join(dir, 'skills'), { recursive: true, force: true })
  mkdirSync(join(dir, 'docs'), { recursive: true })
}
const core = join(ROOT, 'packages/core')
fresh(core)
writeFileSync(join(core, 'docs/README.md'), readme)
writeFileSync(join(core, 'docs/llms.txt'), llms)
writeFileSync(join(core, 'docs/components.md'), components)
writeFileSync(join(core, 'docs/agents.md'), agents)
writeFileSync(join(core, 'docs/functions.md'), functions)
cpSync(join(ROOT, 'skills'), join(core, 'skills'), { recursive: true })
for (const pkg of POINTERS) {
  const dir = join(ROOT, 'packages', pkg)
  fresh(dir)
  writeFileSync(join(dir, 'docs/README.md'), pointer(pkg))
}
console.log(`Package docs: ${items.length} components, ${Math.round(components.length / 1024)} KB, in @uispace/core; pointers in ${POINTERS.length} packages.`)
