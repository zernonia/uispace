import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Badge',
  slug: 'badge',
  description: 'A small label for status, counts and tags.',
  controller: { create: 'createBadge', from: '@uiverse/core/badge', types: ['BadgeVariant'] },
  props: [{ name: 'variant', type: 'BadgeVariant', sync: 'setVariant', optional: true }],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('span', { 'data-slot': 'badge', ref: 'root', ':data-variant': "state.variant ?? 'default'" }, [slot('default', null)]),
  demo: { scene: { class: 'scene-badge', before: '<div class="scene-head"><b>v2.4 · Twenty new blocks</b><small>Released today by Ava Lim</small></div>', after: '<p class="scene-text">Pricing sliders, cookie notices and sign-up steps, all in six frameworks.</p>' },
    imports: ['cycle', 'badgeVariants'],
    state: { variant: "'solid'" },
    props: { variant: 'variant' },
    content: '<span>New</span>',
    controls: [{ label: 'Next variant', set: ['variant', 'cycle(badgeVariants, variant)'] }],
  },
})
