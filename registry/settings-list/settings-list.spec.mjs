import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'SettingsList',
  slug: 'settings-list',
  description: 'A settings list of switches and choices in groups, each change confirmed with a small “Saved” that fades in beside it.',
  controller: { create: 'createSettingsList', from: '@uispace/core/settings-list', types: ['SettingsGroup', 'Setting'] },
  props: [{ name: 'groups', type: 'SettingsGroup[]', sync: 'setGroups' }],
  events: [{ name: 'change', type: '{ id: string; value: boolean | string }', option: 'onChange' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      flip: 'Switch a setting on or off: pass its id.',
      choose: 'Set a choice: pass the setting id and the value.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'settings-list', ref: 'root' }, [
    each('g', 'state.groups', 'g.id', el('section', { 'data-slot': 'settings-list-group' }, [
      el('h4', {}, [text('g.label')]),
      each('s', 'g.items', 's.id', el('div', { 'data-slot': 'settings-list-row', '--i': 's.i' }, [
        el('span', { 'data-slot': 'settings-list-text' }, [el('b', {}, [text('s.label'), when('s.saved', el('em', { 'data-slot': 'settings-list-saved', role: 'status' }, ['Saved']))]), el('small', {}, [text('s.text')])]),
        when('s.isSwitch', el('button', { type: 'button', role: 'switch', 'data-slot': 'settings-list-switch', ':aria-checked': "s.on ? 'true' : 'false'", ':aria-label': 's.label', '@click': 'controller.flip(s.id)' }, [el('i')])),
        when('s.isChoice', el('span', { 'data-slot': 'settings-list-choice', role: 'radiogroup', ':aria-label': 's.label' }, [
          each('o', 's.options', 'o.id', el('button', { type: 'button', role: 'radio', ':aria-checked': "o.on ? 'true' : 'false'", '@click': 'controller.choose(s.id, o.id)' }, [text('o.label')])),
        ])),
      ])),
    ])),
  ]),
  demo: { imports: ['settings'], props: { groups: 'settings' }, events: { change: '`${e.id} → ${e.value}`' } },
})
