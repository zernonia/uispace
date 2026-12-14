import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'InviteForm',
  slug: 'invite-form',
  description: 'Invite teammates: addresses become chips as you type (bad ones turn red and shake), pick a role, send, and the invites slide into the pending list.',
  controller: { create: 'createInviteForm', from: '@uispace/core/invite-form', types: [] },
  props: [
    { name: 'roles', type: "('admin' | 'member' | 'viewer')[]", sync: 'setRoles', optional: true },
    // Used for the placeholder, e.g. "name@acme.com".
    { name: 'domain', type: 'string', sync: 'setDomain', optional: true },
  ],
  events: [{ name: 'invite', type: "{ emails: string[]; role: 'admin' | 'member' | 'viewer' }", option: 'onInvite' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {"actions": {"add": "Add an email address (or several, separated by commas) to the invitations.", "remove": "Take an email address off the list.", "setRoleTo": "The role the invited people get, by its name.", "send": "Send the invitations."}, "confirm": {"send": "Send the invitations."}},
  mount: 'root',
  template: el('section', { 'data-slot': 'invite-form', ref: 'root' }, [
    el('h3', {}, ['Invite your team']),
    el('div', { 'data-slot': 'invite-form-box', ':data-bad': "state.bad ? '' : undefined" }, [
      each('c', 'state.chips', 'c.id', el('span', { 'data-slot': 'invite-form-chip', ':data-bad': "c.bad ? '' : undefined" }, [
        text('c.email'),
        el('button', { type: 'button', ':aria-label': "'Remove ' + c.email", '@click': 'controller.remove(c.email)' }, ['×']),
      ])),
      el('input', { type: 'email', 'data-slot': 'invite-form-input', ':placeholder': 'state.placeholder', 'aria-label': 'Email addresses', multiple: '' }),
    ]),
    el('div', { 'data-slot': 'invite-form-row' }, [
      el('div', { 'data-slot': 'invite-form-roles', role: 'group', 'aria-label': 'Role' }, [
        each('r', 'state.roles', 'r.id', el('button', { type: 'button', ':aria-pressed': "r.on ? 'true' : 'false'", '@click': 'controller.setRoleTo(r.id)' }, [text('r.label')])),
      ]),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', ':disabled': '!state.canSend', '@click': 'controller.send()' }, [text('state.sendLabel')]),
    ]),
    when('state.anySent', el('ul', { 'data-slot': 'invite-form-sent' }, [
      each('s', 'state.sent', 's.id', el('li', { '--i': 's.i' }, [el('span', {}, [text('s.email')]), el('small', {}, [text('s.role'), ' · pending'])])),
    ])),
  ]),
  demo: { props: { domain: "'tally.studio'" }, events: { invite: '`Invited ${e.emails.length} as ${e.role}`' } },
})
