import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'MemberList',
  slug: 'member-list',
  description: 'Team members with roles: press a role to cycle it and the badge flips to the new one; remove someone and undo it for a few seconds.',
  controller: { create: 'createMemberList', from: '@uispace/core/member-list', types: ['Member'] },
  props: [{ name: 'members', type: 'Member[]', sync: 'setMembers' }],
  events: [
    { name: 'roleChange', type: '{ id: string; role: string }', option: 'onRoleChange' },
    { name: 'remove', type: '{ id: string }', option: 'onRemove' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {"actions": {"setRole": "Give a member (by id) a role, by its name.", "remove": "Remove a member by id. It can be undone for a few seconds.", "undo": "Bring back the member just removed."}, "confirm": {"setRole": "Change this person’s role.", "remove": "Remove this person from the team."}},
  mount: 'root',
  template: el('section', { 'data-slot': 'member-list', ref: 'root' }, [
    el('header', { 'data-slot': 'member-list-head' }, [el('h3', {}, ['Members']), el('small', {}, [text('state.count')])]),
    el('ul', {}, [
      each('m', 'state.members', 'm.id', el('li', { 'data-slot': 'member-list-member', ':data-removing': "m.removing ? '' : undefined", '--i': 'm.i' }, [
        el('span', { 'data-slot': 'member-list-avatar', '--hue': 'm.hue', 'aria-hidden': 'true' }, [when('m.avatar', el('img', { 'data-slot': 'member-list-photo', ':src': 'm.avatar', alt: '', draggable: 'false', decoding: 'async' })), text('m.initials')]),
        el('span', { 'data-slot': 'member-list-who' }, [el('b', {}, [text('m.name'), when('m.you', el('small', {}, [' (you)']))]), el('small', {}, [text('m.email')])]),
        when('m.editable',
          el('button', { type: 'button', 'data-slot': 'member-list-role', 'data-agent-confirm': 'Change this person’s role.', ':data-role': 'm.role', ':aria-label': "'Role for ' + m.name + ': ' + m.roleLabel + '. Change'", '@click': 'controller.cycle(m.id)' }, [el('span', {}, [text('m.roleLabel')])]),
          el('span', { 'data-slot': 'member-list-badge', ':data-role': 'm.role' }, [text('m.role')])),
        when('m.editable', el('button', { type: 'button', 'data-slot': 'member-list-remove', ':aria-label': "'Remove ' + m.name", '@click': 'controller.remove(m.id)' }, ['Remove']), el('span')),
      ])),
    ]),
    when('state.undo', el('div', { 'data-slot': 'member-list-undo', role: 'status' }, [el('span', {}, [text('state.undoName'), ' removed']), el('button', { type: 'button', '@click': 'controller.undo()' }, ['Undo'])])),
  ]),
  demo: { imports: ['members'], props: { members: 'members' }, events: { roleChange: '`${e.id} is now ${e.role}`', remove: '`Removed ${e.id}`' } },
})
