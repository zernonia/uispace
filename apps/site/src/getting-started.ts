// The Getting started page's live project, on StackBlitz. It loads with the page and follows the
// reader: as each step comes into view, the project opens that step's file. The projects (one per
// framework) are apps/site/data/getting-started.json, written and tested by `pnpm getting-started`.
type Project = { open: string; component: string; files: Record<string, string> }
type VM = { editor: { openFile(path: string | string[]): Promise<void> } }

const LABEL: Record<string, string> = { react: 'React', vue: 'Vue', svelte: 'Svelte', solid: 'Solid', angular: 'Angular', web: 'Web Components' }
const fw = () => document.documentElement.dataset.fw ?? 'react'
const dark = () => document.documentElement.dataset.theme === 'dark'

let data: Promise<Record<string, Project>> | undefined
const projects = () => (data ??= import('../data/getting-started.json').then((m) => m.default as unknown as Record<string, Project>))
const sdk = () => import('@stackblitz/sdk').then((m) => m.default)

const project = (f: string, p: Project) => ({
  title: `uispace: getting started (${LABEL[f]})`,
  description: 'The toggle group, used, styled, tuned and changed. From uispace.dev/getting-started/',
  template: 'node' as const,
  files: p.files,
})

/** A step's files: `app` and `component` stand for the framework's own files. */
const paths = (spec: string, p: Project) => spec.split(',').map((s) => (s === 'app' ? p.open : s === 'component' ? p.component : s))

export function mountGettingStarted(view: HTMLElement) {
  const live = view.querySelector<HTMLElement>('[data-sb-live]')
  if (!live) return () => {}
  const frame = live.querySelector<HTMLElement>('[data-sb-frame]')!
  const label = live.querySelector<HTMLElement>('[data-sb-file-label]')!
  const steps = [...view.querySelectorAll<HTMLElement>('.gd-step')]
  let vm: VM | undefined
  let shownFor = ''
  let current = 'app'
  let run = 0

  const show = (spec: string) => {
    current = spec
    for (const s of steps) s.toggleAttribute('data-current', s.dataset.sbFile === spec && s === active)
    void projects().then((all) => {
      const files = paths(spec, all[fw()])
      label.textContent = files.join(' + ')
      void vm?.editor.openFile(files).catch(() => {})
    })
  }

  const embed = async () => {
    const f = fw()
    const mine = ++run
    shownFor = f
    vm = undefined
    live.dataset.state = 'loading'
    const [all, sb] = await Promise.all([projects(), sdk()])
    if (mine !== run) return
    const host = document.createElement('div')
    frame.replaceChildren(host)
    const files = paths(current, all[f])
    label.textContent = files.join(' + ')
    const next = (await sb.embedProject(host, project(f, all[f]), {
      openFile: files.join(','), view: 'default', theme: dark() ? 'dark' : 'light', hideNavigation: true, hideExplorer: true, terminalHeight: 0, height: '100%',
    })) as unknown as VM
    if (mine !== run) return
    vm = next
    live.dataset.state = 'live'
  }

  // The step being read: the last one whose top has passed a line a little below the project
  // when the project is stuck above the steps, or a third of the way down the screen beside them.
  let active: HTMLElement | undefined
  let frameReq = 0
  const follow = () => {
    frameReq = 0
    const box = live.getBoundingClientRect()
    const above = box.bottom < innerHeight * 0.75 && box.top >= 0 && getComputedStyle(live).position === 'sticky' && box.width > innerWidth * 0.45
    const line = above ? box.bottom + 80 : innerHeight * 0.33
    let pick = steps[0]
    for (const s of steps) if (s.getBoundingClientRect().top < line) pick = s
    if (pick && pick !== active) {
      active = pick
      show(pick.dataset.sbFile!)
    }
  }
  const onScroll = () => (frameReq ||= requestAnimationFrame(follow))
  addEventListener('scroll', onScroll, { passive: true })
  follow()

  for (const b of live.querySelectorAll('[data-sb-newtab]')) b.addEventListener('click', async () => {
    const f = fw()
    const [all, sb] = await Promise.all([projects(), sdk()])
    sb.openProject(project(f, all[f]), { openFile: paths(current, all[f]).join(','), newWindow: true, theme: dark() ? 'dark' : 'light' })
  })
  // Embedded projects run only in Chromium browsers; elsewhere the editor still loads.
  const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands ?? []
  live.querySelector<HTMLElement>('[data-sb-note]')!.hidden = brands.some((b) => /Chromium|Chrome|Edge/.test(b.brand))

  // Another framework, or the other theme: a new project.
  let theme = dark()
  const watch = new MutationObserver(() => {
    if (shownFor !== fw() || theme !== dark()) {
      theme = dark()
      void embed()
    }
  })
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-fw', 'data-theme'] })
  void embed()
  return () => {
    run++
    removeEventListener('scroll', onScroll)
    watch.disconnect()
  }
}
