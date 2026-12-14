// Builds every "How it works" figure into apps/site/public/how: `pnpm how` (or name some: `pnpm how slider switch`).
import { readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { write, writeIndex } from './lib.mjs'

const dir = join(dirname(fileURLToPath(import.meta.url)), 'figures')
const only = process.argv.slice(2)
const index = {}
for (const file of readdirSync(dir).filter((f) => f.endsWith('.mjs')).sort()) {
  const slug = file.replace(/\.mjs$/, '')
  if (only.length && !only.includes(slug)) continue
  const { build } = await import(pathToFileURL(join(dir, file)))
  index[slug] = write(slug, build)
}
writeIndex(index)
