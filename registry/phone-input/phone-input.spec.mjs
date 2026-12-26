import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

export default defineComponent({
  name: 'PhoneInput',
  slug: 'phone-input',
  description: 'A phone number field with a searchable country list. Numbers take their country’s spacing as you type, and pasting one with its + code finds the country.',
  controller: { create: 'createPhoneInput', from: '@uispace/core/phone-input', types: [] },
  props: [
    // The whole number: "+60123456789".
    { name: 'value', type: 'string', sync: 'setValue', optional: true },
    { name: 'country', type: 'string', sync: 'setCountry', optional: true },
    { name: 'preferred', type: 'string[]', sync: 'setPreferred', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'disabled', type: 'boolean', sync: 'setDisabled', optional: true },
  ],
  events: [{ name: 'valueChange', type: '{ value: string; country: string; valid: boolean }', option: 'onValueChange' }],
  slots: [],
  agent: { actions: { pick: 'Choose the country: pass its two-letter code.' } },
  mount: 'root',
  template: el('div', { 'data-slot': 'phone-input', ref: 'root', role: 'group', ':aria-label': 'state.label', ':data-valid': "state.valid ? '' : undefined", ':data-disabled': "state.disabled ? '' : undefined" }, [
    prim('Popover', { ':open': 'state.open', '@openChange': 'controller.setOpen($value)' }, [
      prim('PopoverTrigger', { 'data-part': 'phone-input-country', ':aria-label': 'state.countryLabel', ':disabled': 'state.disabled' }, [
        el('span', { 'data-slot': 'phone-input-flag', 'aria-hidden': 'true' }, [text('state.flag')]),
        el('span', { 'data-slot': 'phone-input-dial', 'aria-hidden': 'true' }, [text('state.dial')]),
        el('i', { 'data-slot': 'phone-input-arrow', 'aria-hidden': 'true' }),
      ]),
      prim('PopoverContent', { 'data-part': 'phone-input-picker', 'aria-label': 'Country', side: 'bottom', align: 'start' }, [
        el('input', { 'data-slot': 'phone-input-search', type: 'search', placeholder: 'Search a country or code', autocomplete: 'off', role: 'combobox', 'aria-label': 'Search a country or code', 'aria-expanded': 'true', 'aria-controls': 'phone-input-countries', 'aria-autocomplete': 'list', ':aria-activedescendant': 'state.activeId' }),
        el('div', { 'data-slot': 'phone-input-list', id: 'phone-input-countries', role: 'listbox', 'aria-label': 'Countries' }, [
          each('c', 'state.options', 'c.id', el('div', { 'data-slot': 'phone-input-option', ':id': 'c.dom', role: 'option', ':aria-selected': "c.on ? 'true' : 'false'", ':data-active': "c.active ? '' : undefined", '@click': 'controller.pick(c.id)' }, [
            el('span', { 'aria-hidden': 'true' }, [text('c.flag')]),
            el('b', {}, [text('c.name')]),
            el('small', {}, [text('c.dial')]),
          ])),
        ]),
        when('state.none', el('p', { 'data-slot': 'phone-input-empty' }, ['No country matches.'])),
      ]),
    ]),
    el('input', { 'data-slot': 'phone-input-field', type: 'tel', autocomplete: 'tel-national', ':placeholder': 'state.hint', ':aria-label': 'state.label', ':disabled': 'state.disabled' }),
    el('span', { 'data-slot': 'phone-input-done', 'aria-hidden': 'true' }),
  ]),
  demo: {
    scene: { class: 'scene-field', before: '<b>Mobile number</b>', after: '<span class="scene-hint">Try pasting +44 7700 900123: the country follows.</span>' },
    state: { phone: "'+60123456789'" },
    props: { value: 'phone', country: "'MY'", preferred: "['MY', 'SG', 'GB', 'US']", label: "'Mobile number'" },
    sets: { valueChange: ['phone', 'e.value'] },
    events: { valueChange: '`${e.value || "Empty"}${e.valid ? ", valid" : ""}`' },
  },
})
