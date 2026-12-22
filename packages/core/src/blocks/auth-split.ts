// The whole of signing in on one page: sign in, create an account or ask for a new password, with
// the product and a customer's words beside the form. The form changes in place.
import { animate } from 'animejs'
import { define } from '../define'
import { timing } from '../motion'
import { appView, type AppScreen } from './app-screen'
export type { AppScreen }

export type AuthMode = 'signin' | 'signup' | 'reset'
type Options = {
  brand: string
  mode?: AuthMode
  /** Headings for each form. */
  signinTitle?: string; signupTitle?: string; resetTitle?: string
  /** A line under the sign-up heading, e.g. what is free. */
  signupText?: string
  providers?: string[]
  /** The product's screen beside the form. */
  app: AppScreen
  quote?: string; author?: string; byline?: string; avatar?: string
  loading?: boolean
  error?: string
  onAuthenticate?: (e: { mode: AuthMode; email: string; password: string; name: string }) => void
  onProvider?: (e: { provider: string }) => void
}
const valid = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
const still = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export function createAuthSplit(options: Options) {
  let root: HTMLElement | undefined
  let memo = { key: undefined as AppScreen | undefined, app: appView(undefined) }
  return define(options, {
    props: ['brand', 'mode', 'signinTitle', 'signupTitle', 'resetTitle', 'signupText', 'providers', 'app', 'quote', 'author', 'byline', 'avatar', 'loading', 'error'],
    defaults: { mode: 'signin' as AuthMode, signinTitle: 'Welcome back', signupTitle: 'Create your account', resetTitle: 'Get a new password', providers: [] },
    local: { mode: '' as AuthMode | '', reveal: false, problem: '', sent: '' },
    view: (p, l) => {
      if (memo.key !== p.app) memo = { key: p.app, app: appView(p.app) }
      const mode = l.mode || p.mode || 'signin'
      const up = mode === 'signup'
      const reset = mode === 'reset'
      return {
        brand: p.brand ?? '', mark: (p.brand ?? '').slice(0, 1).toUpperCase(), mode, up, reset,
        title: (up ? p.signupTitle : reset ? p.resetTitle : p.signinTitle) ?? '',
        text: up ? p.signupText ?? '' : reset ? 'Tell us your email and we’ll send a link.' : '',
        providers: reset ? [] : (p.providers ?? []).map((x) => ({ id: x, label: x })),
        hasProviders: !reset && (p.providers ?? []).length > 0,
        app: memo.app, quote: p.quote ?? '', author: p.author ?? '', byline: p.byline ?? '', avatar: p.avatar ?? '',
        reveal: l.reveal, loading: !!p.loading, error: l.problem || p.error || '',
        sent: l.sent, submit: p.loading ? 'One moment…' : up ? 'Create account' : reset ? 'Send the link' : 'Sign in',
        ask: up ? 'Already have an account?' : reset ? 'Remembered it?' : `New to ${p.brand}?`, other: up || reset ? 'Sign in' : 'Create an account',
        passwordKind: l.reveal ? 'text' : 'password', passwordFill: up ? 'new-password' : 'current-password',
      }
    },
    actions: (ctx) => ({
      /** Show another form: "signin", "signup" or "reset". */
      go(mode: AuthMode) {
        ctx.update({ mode, problem: '', sent: '' })
        const form = root?.querySelector<HTMLElement>('[data-slot="auth-split-form"]')
        if (form && !still()) animate(form, { opacity: [0, 1], translateY: [10, 0], ...timing({ duration: 380 }, form) })
      },
      swap() {
        const now = ctx.local().mode || ctx.props().mode || 'signin'
        this.go(now === 'signin' ? 'signup' : 'signin')
      },
      toggleReveal() { ctx.update({ reveal: !ctx.local().reveal }) },
      provider(id: string) { ctx.emit('provider', { provider: id }) },
    }),
    mount: (el, ctx) => {
      root = el
      const fail = (problem: string, name: string) => {
        ctx.update({ problem })
        const form = el?.querySelector<HTMLElement>('[data-slot="auth-split-form"]')
        if (form && !still()) animate(form, { translateX: [0, -8, 8, -5, 5, 0], duration: 420, ease: 'outQuad' })
        el?.querySelector<HTMLInputElement>(`input[name="${name}"]`)?.focus()
      }
      const onSubmit = (e: Event) => {
        e.preventDefault()
        const d = Object.fromEntries(new FormData(e.target as HTMLFormElement)) as Record<string, string>
        const mode = ctx.local().mode || ctx.props().mode || 'signin'
        if (mode === 'signup' && !d.name?.trim()) return fail('Tell us your name.', 'name')
        if (!valid(d.email ?? '')) return fail('That doesn’t look like an email address.', 'email')
        if (mode !== 'reset' && (d.password ?? '').length < 8) return fail('Passwords have at least 8 characters.', 'password')
        ctx.update({ problem: '', sent: mode === 'reset' ? `A link is on its way to ${d.email.trim()}.` : '' })
        ctx.emit('authenticate', { mode, email: d.email.trim(), password: d.password ?? '', name: d.name ?? '' })
      }
      el?.addEventListener('submit', onSubmit)
      return () => el?.removeEventListener('submit', onSubmit)
    },
  })
}
