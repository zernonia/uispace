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
import charts from './charts.mjs'
import ui4 from './ui-4.mjs'
import amicro from './amicro.mjs'

export default { ...primitives, ...ui, ...ui3, ...ui4, ...amicro, ...charts, ...blocks, ...blocks4, ...motion, ...pro }
