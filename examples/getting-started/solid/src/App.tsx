import { createSignal } from 'solid-js'
import { ToggleGroup } from './components/uispace/toggle-group'
import { stages, views } from './data'

export function App() {
  const [view, setView] = createSignal(['grid'])
  const [styled, setStyled] = createSignal(['grid'])
  const [stage, setStage] = createSignal(['todo'])
  return (
    <main>
      <section class="demo">
        <h2>2. Use it</h2>
        <ToggleGroup items={views} value={view()} onValueChange={(e) => setView(e.value)} />
        <p>Value: {view().join(', ')}</p>
      </section>
      <section class="demo">
        <h2>3–4. Style it, tune its motion</h2>
        <ToggleGroup class="view-switch" items={views} value={styled()} onValueChange={(e) => setStyled(e.value)} />
        <p>The class and the springs are in app.css.</p>
      </section>
      <section class="demo">
        <h2>5. Change what it does</h2>
        <ToggleGroup multiple items={stages} value={stage()} onValueChange={(e) => setStage(e.value)} />
        <p>Several can be on, and the last one stays on: {stage().join(', ')}</p>
      </section>
    </main>
  )
}
