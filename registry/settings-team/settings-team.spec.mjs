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
