// The Agents page's console: a real component, a real bridge, and buttons that make the calls
// a model's tool calls would.
import { createAgent } from '@uispace/core/agent'

let agent: ReturnType<typeof createAgent> | null = null

export async function mountAgentsDemo(root: HTMLElement, mount: (el: HTMLElement) => Promise<unknown>) {
  const demo = root.querySelector<HTMLElement>('[data-agent-demo]')
  if (!demo) return
  agent ??= createAgent()
  const stage = demo.querySelector<HTMLElement>('[data-agent-stage]')!
  const out = demo.querySelector<HTMLElement>('[data-agent-out]')!
  await mount(stage)
  const ours = () => agent!.snapshot().find((c) => c.component === 'rating-summary' && stage.querySelector('[data-slot="rating-summary"]'))
  const show = (call: string, value: unknown) => { out.textContent = `${call}\n\n${JSON.stringify(value, null, 2)}` }
  demo.addEventListener('click', async (e) => {
    const run = (e.target as Element).closest<HTMLElement>('[data-agent-run]')?.dataset.agentRun
    const entry = ours()
    if (!run || !entry) return
    if (run === 'snapshot') return show('agent.snapshot()  // this component’s entry', entry)
    const step = run === 'filter' ? { ref: entry.ref, action: 'filter', args: [5] } : run === 'press' ? { ref: entry.ref, action: 'press', args: ['3 star'] } : { ref: entry.ref, action: 'press', args: ['Seven stars'] }
    const result = await agent!.act({ steps: [step] })
    show(`await agent.act({ steps: [${JSON.stringify(step)}] })`, { ok: result.ok, ...(result.error ? { error: result.error } : {}), steps: result.steps })
  })
}
