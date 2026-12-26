// Docs for every component page: intro, accessibility, extra demos, FAQ, prop notes and
// pairings. Anatomy, data attributes, CSS variables, usage and install steps are derived
// from the specs and the theme at build time (apps/site/docs.mjs).
import ui from './ui.mjs'
import motion from './motion.mjs'
import pro from './pro.mjs'
import primitives from './primitives.mjs'
import ui3 from './ui-3.mjs'
import blocks from './blocks.mjs'
import blocks4 from './blocks-4.mjs'
import blocks5 from './blocks-5.mjs'
import charts from './charts.mjs'
import maps from './maps.mjs'
import blocksMaps from './blocks-maps.mjs'
import ui4 from './ui-4.mjs'
import ui5 from './ui-5.mjs'
import amicro from './amicro.mjs'
import variants from './variants.mjs'

const docs = { ...primitives, ...ui, ...ui3, ...ui4, ...ui5, ...amicro, ...charts, ...maps, ...blocks, ...blocks4, ...blocks5, ...blocksMaps, ...motion, ...pro }
// The extra demos in variants.mjs join each component's own.
for (const [slug, extra] of Object.entries(variants)) {
  const doc = (docs[slug] ??= {})
  const ids = new Set((doc.demos ?? []).map((d) => d.id))
  doc.demos = [...(doc.demos ?? []), ...extra.filter((d) => !ids.has(d.id))]
}
export default docs
