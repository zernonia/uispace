import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

const chip = (x, action, role) => el('button', { type: 'button', role, ':aria-checked': `${x}.on ? 'true' : 'false'`, '--i': `${x}.i`, '@click': `controller.${action}(${x}.id)` }, [when(`${x}.emoji`, el('span', { 'aria-hidden': 'true' }, [text(`${x}.emoji`)])), text(`${x}.label`)])

export default defineComponent({
  name: 'OnboardingWelcome',
  slug: 'onboarding-welcome',
  block: 'Onboarding',
  description: 'A three-step welcome: what you do, what you are here for, then a ready screen; steps slide sideways under a progress bar and the end bursts into dots.',
  controller: { create: 'createOnboardingWelcome', from: '@uispace/core/blocks/onboarding-welcome', types: ['Choice'] },
  props: [
    { name: 'product', type: 'string', sync: 'setProduct', optional: true },
    { name: 'question', type: 'string', sync: 'setQuestion', optional: true },
    { name: 'hint', type: 'string', sync: 'setHint', optional: true },
    { name: 'roles', type: 'Choice[]', sync: 'setRoles' },
    // The second step’s question.
    { name: 'interestsQuestion', type: 'string', sync: 'setInterestsQuestion', optional: true },
    { name: 'interests', type: 'Choice[]', sync: 'setInterests' },
  ],
  events: [{ name: 'finish', type: '{ role: string; interests: string[] }', option: 'onFinish' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      role: 'Choose what you do: pass the role id.',
      interest: 'Add or remove an interest: pass its id.',
      next: 'Go to the next step.',
      back: 'Go back a step.',
      restart: 'Start the welcome again.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'onboarding-welcome', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'onboarding-welcome-card', ':data-last': "state.last ? '' : undefined" }, [
      el('div', { 'data-slot': 'onboarding-welcome-top' }, [
        el('span', { 'data-slot': 'onboarding-welcome-progress', role: 'progressbar', 'aria-valuemin': '1', 'aria-valuemax': '3', ':aria-valuenow': 'state.step + 1', 'aria-label': 'Progress', '--pct': 'state.pct' }),
        el('small', {}, [text('state.count')]),
      ]),
      el('div', { 'data-slot': 'onboarding-welcome-viewport' }, [
        el('div', { 'data-slot': 'onboarding-welcome-track', '--shift': 'state.shift' }, [
          el('div', { 'data-slot': 'onboarding-welcome-step', ':aria-hidden': "state.step !== 0 ? 'true' : undefined" }, [
            el('h2', {}, [when('state.product', el('span', {}, ['Welcome to ', text('state.product'), '. '])), text('state.question')]),
            el('p', {}, [text('state.hint')]),
            prim('RadioGroup', { 'data-part': 'onboarding-welcome-chips', 'data-variant': 'chips', 'aria-label': 'Role', ':value': 'state.rolePick', '@valueChange': 'controller.role($value)' }, [
              each('r', 'state.roles', 'r.id', prim('Radio', { ':value': 'r.id', '--i': 'r.i' }, [when('r.emoji', el('span', { 'aria-hidden': 'true' }, [text('r.emoji')])), text('r.label')])),
            ]),
          ]),
          el('div', { 'data-slot': 'onboarding-welcome-step', ':aria-hidden': "state.step !== 1 ? 'true' : undefined" }, [
            el('h2', {}, [text('state.next2')]),
            el('p', {}, ['Pick as many as you like. ', el('b', {}, [text('state.picked')])]),
            el('div', { 'data-slot': 'onboarding-welcome-chips', role: 'group', 'aria-label': 'Interests' }, [each('x', 'state.interests', 'x.id', chip('x', 'interest', 'checkbox'))]),
          ]),
          el('div', { 'data-slot': 'onboarding-welcome-step', 'data-done': '', ':aria-hidden': "state.step !== 2 ? 'true' : undefined" }, [
            el('span', { 'data-slot': 'onboarding-welcome-burst', 'aria-hidden': 'true' }, [each('d', 'state.dots', 'd.id', el('i', { '--i': 'd.i', '--hue': 'd.hue' }))]),
            el('h2', {}, ['You’re all set']),
            el('p', {}, ['Starting with ', text('state.summary'), '.']),
            el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'ghost', 'data-size': 'sm', '@click': 'controller.restart()' }, ['Start over']),
          ]),
        ]),
      ]),
      when('!state.last', el('div', { 'data-slot': 'onboarding-welcome-nav' }, [
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'ghost', ':disabled': 'state.first', '@click': 'controller.back()' }, ['Back']),
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', ':disabled': '!state.canNext', '@click': 'controller.next()' }, [text('state.next')]),
      ])),
    ]),
  ]),
  demo: { imports: ['onboardRoles', 'onboardInterests'], props: { product: "'uispace'", hint: "'We’ll tune examples and templates to fit.'", interestsQuestion: "'What are you building?'", roles: 'onboardRoles', interests: 'onboardInterests' }, events: { finish: '`${e.role}: ${e.interests.join(", ")}`' } },
})
