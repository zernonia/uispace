// Docs for every component page: intro, accessibility, extra demos, FAQ, prop notes and
// pairings. Anatomy, data attributes, CSS variables, usage and install steps are derived
// from the specs and the theme at build time (apps/site/docs.mjs).
import ui from './ui.mjs'
import motion from './motion.mjs'
import pro from './pro.mjs'
import primitives from './primitives.mjs'

export default { ...primitives, ...ui, ...motion, ...pro }
