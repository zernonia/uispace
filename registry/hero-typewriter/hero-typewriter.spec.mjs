import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import ScrambleText from '../scramble-text/scramble-text.spec.mjs'
import Typewriter from '../typewriter/typewriter.spec.mjs'
import Marquee from '../marquee/marquee.spec.mjs'

export default defineComponent({
  name: 'HeroTypewriter',
  slug: 'hero-typewriter',
  block: 'Hero',
  description: 'A hero whose headline types its last word, with a scrambled badge and logos scrolling underneath.',
  controller: { create: 'createHeroTypewriter', from: '@uispace/core/blocks/hero-typewriter', types: [] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'lead', type: 'string', sync: 'setLead' },
    { name: 'words', type: 'string[]', sync: 'setWords' },
    { name: 'badge', type: 'string', sync: 'setBadge', optional: true },
    { name: 'logos', type: 'string[]', sync: 'setLogos', optional: true },
    { name: 'primary', type: 'string', sync: 'setPrimary', optional: true },
    { name: 'secondary', type: 'string', sync: 'setSecondary', optional: true },
  ],
  events: [
    { name: 'action', type: "{ action: 'primary' | 'secondary' }", option: 'onAction' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      action: 'Follow a button: pass "primary" or "secondary".',
    },
  },
  mount: 'root',
  template: section('hero-typewriter', [
    el('p', { 'data-slot': 'hero-typewriter-badge' }, [use(ScrambleText, { ':text': 'state.badge' })]),
    el('h1', {}, [text('state.lead'), ' ', use(Typewriter, { ':words': 'state.words' })]),
    when('state.subheading', el('p', { 'data-slot': 'hero-typewriter-sub' }, [text('state.subheading')])),
    el('div', { 'data-slot': 'block-actions' }, [
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', '@click': "controller.action('primary')" }, [text('state.primary')]),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', '@click': "controller.action('secondary')" }, [text('state.secondary')]),
    ]),
    when('state.logos.length', use(Marquee, { ':items': 'state.logos' })),
  ]),
  demo: { imports: ['heroWords', 'logoNames'], props: { subheading: "'Motion-first components for React, Vue, Svelte, Solid, Angular and the web.'", lead: "'Interfaces that'", words: 'heroWords', logos: 'logoNames' }, events: { action: '`Pressed ${e.action}`' } },
})
