import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import LimelightNav from '../limelight-nav/limelight-nav.spec.mjs'
import TextReveal from '../text-reveal/text-reveal.spec.mjs'

export default defineComponent({
  name: 'FeaturesLimelight',
  slug: 'features-limelight',
  block: 'Features',
  description: 'Features under a limelight nav: pick one and its card swaps in, its line revealed word by word.',
  controller: { create: 'createFeaturesLimelight', from: '@uispace/core/blocks/features-limelight', types: ['LimelightFeature'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'features', type: 'LimelightFeature[]', sync: 'setFeatures' },
    { name: 'value', type: 'string', sync: 'setValue', optional: true },
  ],
  events: [
    { name: 'change', type: '{ id: string }', option: 'onChange' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      pick: 'Show one feature: pass its id.',
    },
  },
  mount: 'root',
  template: section('features-limelight', [
    head(),
    use(LimelightNav, { ':items': 'state.items', ':value': 'state.value', '@valueChange': 'controller.pick($event.value)' }),
    el('article', { 'data-slot': 'features-limelight-card', 'aria-live': 'polite' }, [
      el('div', {}, [
        el('h3', {}, [text('state.title')]),
        use(TextReveal, { ':text': 'state.text', by: 'word' }),
        el('ul', {}, [each('x', 'state.points', 'x.id', el('li', {}, [text('x.t')]))]),
      ]),
      when('state.image', el('img', { ':src': 'state.image', alt: '', decoding: 'async' })),
    ]),
  ]),
  demo: { imports: ['limelightFeatures'], props: { heading: "'Everything in one place'", subheading: "'Pick a part of the app.'", features: 'limelightFeatures' }, events: { change: '`Feature ${e.id}`' } },
})
