import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Badge',
  slug: 'badge',
  description: 'A small label for status, counts and tags.',
  controller: { create: 'createBadge', from: '@uispace/core/badge', types: ['BadgeVariant'] },
  props: [{ name: 'variant', type: 'BadgeVariant', sync: 'setVariant', optional: true }],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('span', { 'data-slot': 'badge', ref: 'root', ':data-variant': "state.variant ?? 'default'" }, [slot('default', null)]),
  demo: { scene: { class: 'scene-badge', before: '<img class="scene-wide" alt="" src="https://images.unsplash.com/photo-1508592931388-95bc7b61033d?auto=format&amp;fit=crop&amp;w=720&amp;h=300&amp;q=75" /><div class="scene-head"><b>Lofoten in winter</b><small>Added today by Ava Lim</small></div>', after: '<p class="scene-text">Twelve cabins, two ferries and one very good bakery.</p>' },
    imports: ['cycle', 'badgeVariants'],
    state: { variant: "'solid'" },
    props: { variant: 'variant' },
    content: '<span>New</span>',
    controls: [{ label: 'Next variant', set: ['variant', 'cycle(badgeVariants, variant)'] }],
  },
})
