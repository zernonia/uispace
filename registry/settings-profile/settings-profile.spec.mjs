import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

const field = (name, label, attrs = {}) => el('label', { 'data-slot': 'settings-profile-field' }, [el('span', {}, [label]), el('input', { name, ...attrs })])

export default defineComponent({
  name: 'SettingsProfile',
  slug: 'settings-profile',
  block: 'Settings',
  description: 'A profile form: any edit brings up a bar from the bottom with Reset and Save, saving flashes a tick, and the avatar’s colour comes from swatches.',
  controller: { create: 'createSettingsProfile', from: '@uispace/core/blocks/settings-profile', types: ['Profile'] },
  props: [
    { name: 'profile', type: 'Profile', sync: 'setProfile' },
    { name: 'hues', type: 'number[]', sync: 'setHues', optional: true },
  ],
  events: [{ name: 'save', type: 'Profile', option: 'onSave' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      hue: 'Set the avatar colour: pass a hue, 0 to 360.',
      reset: 'Put the form back as it was.',
      save: 'Save the profile.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'settings-profile', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('form', { 'data-slot': 'settings-profile-card', ':data-dirty': "state.dirty ? '' : undefined" }, [
      el('header', {}, [el('h2', {}, ['Profile']), el('p', {}, ['How others see you across the workspace.'])]),
      el('div', { 'data-slot': 'settings-profile-avatar' }, [
        el('span', { 'data-slot': 'settings-profile-face', '--hue': 'state.hue', 'aria-hidden': 'true' }, [when('state.avatar', el('img', { 'data-slot': 'settings-profile-image', ':src': 'state.avatar', alt: '', draggable: 'false', decoding: 'async' })), text('state.initials')]),
        el('div', {}, [
          el('b', {}, [text('state.shown')]),
          prim('RadioGroup', { 'data-part': 'settings-profile-hues', 'data-variant': 'swatches', ':value': "state.huePick", '@valueChange': "controller.hue($value)", 'aria-label': 'Avatar colour' }, [
            each('h', 'state.hues', 'h.id', prim('Radio', { ':value': "h.id", '--hue': 'h.h', ':aria-label': 'h.label' })),
          ]),
        ]),
      ]),
      el('div', { 'data-slot': 'settings-profile-fields' }, [
        field('name', 'Name', { autocomplete: 'name' }),
        el('label', { 'data-slot': 'settings-profile-field' }, [el('span', {}, ['Username']), el('span', { 'data-slot': 'settings-profile-at' }, [el('i', {}, ['@']), el('input', { name: 'username', autocomplete: 'username' })])]),
        field('email', 'Email', { type: 'email', autocomplete: 'email' }),
        el('label', { 'data-slot': 'settings-profile-field', 'data-wide': '' }, [el('span', {}, ['Bio']), el('textarea', { name: 'bio' })]),
      ]),
      el('div', { 'data-slot': 'settings-profile-bar', role: 'region', 'aria-label': 'Unsaved changes' }, [
        el('span', {}, ['You have unsaved changes']),
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'ghost', 'data-size': 'sm', '@click': 'controller.reset()' }, ['Reset']),
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'sm', '@click': 'controller.save()' }, ['Save']),
      ]),
      when('state.saved', el('p', { 'data-slot': 'settings-profile-saved', role: 'status' }, [el('i', { 'aria-hidden': 'true' }), 'Profile saved'])),
    ]),
  ]),
  demo: { imports: ['profile'], props: { profile: 'profile' }, events: { save: '`Saved ${e.name}`' } },
})
