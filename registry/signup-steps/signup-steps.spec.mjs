import { defineComponent, el, text, each, when } from '../spec.mjs'

const field = (label, input, hint) => el('label', { 'data-slot': 'signup-steps-field' }, [el('span', {}, [label]), el('input', input), ...(hint ? [el('small', {}, [hint])] : [])])

export default defineComponent({
  name: 'SignupSteps',
  slug: 'signup-steps',
  block: 'Login',
  description: 'Sign-up in three steps (account, profile, plan): each checks its fields, the panels slide the way you are going and the bar fills to match.',
  controller: { create: 'createSignupSteps', from: '@uispace/core/blocks/signup-steps', types: ['SignupPlan', 'SignupDone'] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    // The choices for "What do you do?".
    { name: 'roles', type: 'string[]', sync: 'setRoles' },
    { name: 'plans', type: 'SignupPlan[]', sync: 'setPlans' },
  ],
  events: [{ name: 'complete', type: 'SignupDone', option: 'onComplete' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      back: 'Go back a step.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'signup-steps', 'data-block': '', ref: 'root', ':data-direction': 'state.direction' }, [
    el('div', { 'data-slot': 'signup-steps-card' }, [
      el('h2', {}, [text('state.title')]),
      el('ol', { 'data-slot': 'signup-steps-progress' }, [
        each('st', 'state.steps', 'st.id', el('li', { ':data-current': "st.current ? '' : undefined", ':data-done': "st.done ? '' : undefined", ':aria-current': "st.current ? 'step' : undefined" }, [el('span', { 'aria-hidden': 'true' }, [text('st.n')]), text('st.label')])),
      ]),
      el('div', { 'data-slot': 'signup-steps-bar', 'aria-hidden': 'true', '--fill': 'state.fill' }),
      el('p', { 'data-slot': 'sr-only', role: 'status' }, [text('state.stepText')]),
      when('!state.done',
        el('form', { 'data-slot': 'signup-steps-form', novalidate: '' }, [
          el('fieldset', { 'data-slot': 'signup-steps-panel', ':data-current': "state.step === 0 ? '' : undefined" }, [
            el('legend', { 'data-slot': 'sr-only' }, ['Account']),
            field('Email', { type: 'email', name: 'email', autocomplete: 'email', placeholder: 'you@company.com' }),
            field('Password', { type: 'password', name: 'password', autocomplete: 'new-password' }, 'At least 8 characters.'),
          ]),
          el('fieldset', { 'data-slot': 'signup-steps-panel', ':data-current': "state.step === 1 ? '' : undefined" }, [
            el('legend', { 'data-slot': 'sr-only' }, ['Profile']),
            field('Full name', { type: 'text', name: 'name', autocomplete: 'name' }),
            el('fieldset', { 'data-slot': 'signup-steps-choices' }, [
              el('legend', {}, ['What do you do?']),
              each('r', 'state.roles', 'r.id', el('label', { 'data-slot': 'signup-steps-chip' }, [el('input', { type: 'radio', name: 'role', ':value': 'r.id' }), el('span', {}, [text('r.label')])])),
            ]),
          ]),
          el('fieldset', { 'data-slot': 'signup-steps-panel', ':data-current': "state.step === 2 ? '' : undefined" }, [
            el('legend', { 'data-slot': 'sr-only' }, ['Plan']),
            el('div', { 'data-slot': 'signup-steps-plans' }, [
              each('p', 'state.plans', 'p.id', el('label', { 'data-slot': 'signup-steps-plan' }, [
                el('input', { type: 'radio', name: 'plan', ':value': 'p.id' }),
                el('span', {}, [el('strong', {}, [text('p.name')]), el('span', {}, [text('p.text')])]),
                el('b', {}, [text('p.price')]),
              ])),
            ]),
          ]),
          el('p', { 'data-slot': 'signup-steps-error', 'aria-live': 'polite' }, [text('state.error')]),
          el('div', { 'data-slot': 'signup-steps-actions' }, [
            when('state.step > 0', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'ghost', '@click': 'controller.back()' }, ['Back'])),
            el('button', { type: 'submit', 'data-slot': 'button', 'data-variant': 'solid' }, [text("state.last ? 'Create account' : 'Continue'")]),
          ]),
        ]),
        el('div', { 'data-slot': 'signup-steps-done', role: 'status' }, [
          el('span', { 'data-slot': 'signup-steps-check', 'aria-hidden': 'true' }),
          el('h3', {}, ['Welcome, ', text('state.name')]),
          el('p', {}, ['Your account is ready. We sent a link to confirm your email.']),
        ])),
    ]),
  ]),
  demo: { imports: ['signupRoles', 'signupPlans'], props: { title: "'Create your account'", roles: 'signupRoles', plans: 'signupPlans' }, events: { complete: '`Welcome ${e.name}, ${e.role}, ${e.plan}`' } },
})
