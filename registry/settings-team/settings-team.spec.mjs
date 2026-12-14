import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import AvatarStack from '../avatar-stack/avatar-stack.spec.mjs'
import InviteForm from '../invite-form/invite-form.spec.mjs'
import MemberList from '../member-list/member-list.spec.mjs'

export default defineComponent({
  name: 'SettingsTeam',
  slug: 'settings-team',
  block: 'Settings',
  description: 'Team settings: invite people (they join the list at once), change roles, remove people, and see the seats used.',
  controller: { create: 'createSettingsTeam', from: '@uispace/core/blocks/settings-team', types: ['Member'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'members', type: 'Member[]', sync: 'setMembers' },
    { name: 'seats', type: 'number', sync: 'setSeats', optional: true },
    { name: 'domain', type: 'string', sync: 'setDomain', optional: true },
  ],
  events: [
    { name: 'invite', type: "{ emails: string[]; role: 'admin' | 'member' | 'viewer' }", option: 'onInvite' },
    { name: 'remove', type: '{ id: string }', option: 'onRemove' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      invite: 'Invite people to the team: pass a list of email addresses and a role ("admin", "member" or "viewer").',
      remove: 'Remove a person from the team: pass their id.',
      role: 'Change a person’s role: pass their id and "admin", "member" or "viewer".',
    },
    // A person approves these first.
    confirm: { invite: 'Invite people to the team.', remove: 'Remove a person from the team.', role: 'Change a person’s role.' },
  },
  mount: 'root',
  template: section('settings-team', [
    head(),
    el('div', { 'data-slot': 'settings-team-seats' }, [
      use(AvatarStack, { ':items': 'state.avatars', ':max': '5' }),
      el('div', {}, [el('b', {}, [text('state.seatsText')]), el('span', { 'data-slot': 'block-meter', '--used': 'state.used', ':data-full': "state.full ? '' : undefined", 'aria-hidden': 'true' }, [el('i')])]),
    ]),
    el('div', { 'data-slot': 'settings-team-grid' }, [
      use(InviteForm, { ':domain': 'state.domain', '@invite': 'controller.invite($event.emails, $event.role)' }),
      use(MemberList, { ':members': 'state.members', '@remove': 'controller.remove($event.id)', '@roleChange': 'controller.role($event.id, $event.role)' }),
    ]),
  ]),
  demo: { imports: ['members'], props: { heading: "'Team'", subheading: "'Invite people and choose what they can do.'", members: 'members', seats: '6', domain: "'tally.studio'" }, events: { invite: '`Invited ${e.emails.length}`', remove: '`Removed ${e.id}`' } },
})
