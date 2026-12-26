import { defineComponent, el, text, each, when } from '../spec.mjs'

const select = (part, list, label) => el('span', { 'data-slot': 'filter-builder-select', 'data-for': part }, [
  el('select', { 'data-part': part, ':data-rule': 'r.id', ':data-value': `r.${part}`, 'aria-label': label }, [
    each('o', list, 'o.value', el('option', { ':value': 'o.value' }, [text('o.label')])),
  ]),
])

export default defineComponent({
  name: 'FilterBuilder',
  slug: 'filter-builder',
  description: 'Rules people can build themselves: a field, a condition and a value, joined by and / or, in groups inside groups. A small helper runs the result over your rows.',
  controller: { create: 'createFilterBuilder', from: '@uispace/core/filter-builder', types: ['FilterField', 'FilterGroup'] },
  props: [
    { name: 'fields', type: 'FilterField[]', sync: 'setFields' },
    { name: 'value', type: 'FilterGroup', sync: 'setValue', optional: true },
    // How deep groups may go; 1 is a flat list.
    { name: 'depth', type: 'number', sync: 'setDepth', optional: true },
  ],
  events: [{ name: 'valueChange', type: '{ value: FilterGroup; count: number }', option: 'onValueChange' }],
  slots: [],
  agent: {
    actions: {
      addRule: 'Add a rule: pass the group id, or "root".',
      addGroup: 'Add a group of rules: pass the group id it goes in, or "root".',
      remove: 'Remove a rule or a group: pass its id.',
      toggleJoin: 'Switch a group between "and" and "or": pass its id.',
      clear: 'Remove every rule.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'filter-builder', ref: 'root', role: 'group', 'aria-label': 'Filters' }, [
    el('ul', { 'data-slot': 'filter-builder-rows' }, [
      each('r', 'state.rows', 'r.id', el('li', { 'data-slot': 'filter-builder-row', ':data-level': 'r.level', ':data-start': 'r.start', ':data-end': 'r.end' }, [
        el('div', { 'data-slot': 'filter-builder-line', ':data-group': "r.group ? '' : undefined" }, [
          when('r.canJoin', el('button', { type: 'button', 'data-slot': 'filter-builder-join', ':aria-label': 'r.joinLabel', '@click': 'controller.toggleJoin(r.joinId)' }, [text('r.lead')]), el('span', { 'data-slot': 'filter-builder-lead' }, [text('r.lead')])),
          when('r.group', el('span', { 'data-slot': 'filter-builder-group' }, [text('r.name')]), el('div', { 'data-slot': 'filter-builder-fields' }, [
            select('field', 'state.fields', 'Field'),
            select('op', 'r.ops', 'Condition'),
            when("r.kind === 'choice'", select('value', 'r.choices', 'Value')),
            when("r.kind === 'input'", el('input', { 'data-slot': 'filter-builder-value', 'data-part': 'value', ':data-rule': 'r.id', ':data-value': 'r.value', ':type': 'r.input', placeholder: 'Value', 'aria-label': 'Value' })),
          ])),
          when('r.group', el('button', { type: 'button', 'data-slot': 'filter-builder-add', ':data-to': 'r.id', '@click': 'controller.addRule(r.id)' }, ['Add rule'])),
          when('r.deep', el('button', { type: 'button', 'data-slot': 'filter-builder-add', '@click': 'controller.addGroup(r.id)' }, ['Add group'])),
          el('button', { type: 'button', 'data-slot': 'filter-builder-remove', ':aria-label': 'r.removeLabel', '@click': 'controller.remove(r.id)' }),
        ]),
      ])),
    ]),
    when('state.empty', el('p', { 'data-slot': 'filter-builder-empty' }, ['No rules yet: everything is shown.'])),
    el('footer', { 'data-slot': 'filter-builder-foot' }, [
      el('button', { type: 'button', 'data-slot': 'filter-builder-add', '@click': "controller.addRule('root')" }, ['Add rule']),
      when('state.canGroup', el('button', { type: 'button', 'data-slot': 'filter-builder-add', '@click': "controller.addGroup('root')" }, ['Add group'])),
      el('span', { 'data-slot': 'filter-builder-count', 'aria-live': 'polite' }, [text('state.summary')]),
    ]),
  ]),
  demo: {
    imports: ['filterFields', 'filterStart'],
    props: { fields: 'filterFields', value: 'filterStart' },
    events: { valueChange: '`${e.count} rules, joined by ${e.value.join}`' },
  },
})
