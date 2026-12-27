const q = new URLSearchParams(location.search)
const themes: any = { on: () => import('./theme.css'), none: async () => {} }
const libs = import.meta.glob('./libs/*.{ts,tsx}')
const run = async () => {
  const name = q.get('lib'), t = q.get('theme') ?? 'on', dark = q.has('dark')
  const key = name && Object.keys(libs).find((k) => k.replace(/^.*\/|(\.solid)?\.tsx?$/g, '') === name)
  if (q.has('themefirst')) await themes[t]()
  const mod: any = key ? await libs[key]() : null
  if (!q.has('themefirst')) await themes[t]()
  if (mod) await mod.default(document.getElementById('lib'), dark, q.has('dialog'))
  if (q.has('us')) (await import('./us/panel')).panel(document.getElementById('us')!)
  if (q.has('dialog')) { const { phone } = await import('./us/panel'); (window as any).phone = phone
    const seen = new WeakSet(); const go = () => document.querySelectorAll('.in-dialog').forEach((e) => { if (!seen.has(e)) { seen.add(e); phone(e as HTMLElement) } }); new MutationObserver(go).observe(document.body, { childList: true, subtree: true }); go() }
  document.body.dataset.ready = ''
}
run().catch((e) => { document.body.dataset.ready = 'error'; console.error(e) })
