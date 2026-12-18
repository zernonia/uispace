import { defineToggleGroup, type ToggleGroupElement } from './components/uispace/toggle-group'
import { stages, views } from './data'
import './app.css'

defineToggleGroup() // <us-toggle-group>

function demo(title: string, note: (value: string[]) => string, props: Partial<ToggleGroupElement>, className = '') {
  const section = document.createElement('section')
  section.className = 'demo'
  const h2 = Object.assign(document.createElement('h2'), { textContent: title })
  const group = document.createElement('us-toggle-group') as ToggleGroupElement
  if (className) group.className = className
  Object.assign(group, props)
  const p = Object.assign(document.createElement('p'), { textContent: note(props.value ?? []) })
  group.addEventListener('valuechange', (e) => {
    const value = (e as CustomEvent<{ value: string[] }>).detail.value
    group.value = value
    p.textContent = note(value)
  })
  section.append(h2, group, p)
  return section
}

document.getElementById('app')!.append(
  demo('2. Use it', (v) => `Value: ${v.join(', ')}`, { items: views, value: ['grid'] }),
  demo('3–4. Style it, tune its motion', () => 'The class and the springs are in app.css.', { items: views, value: ['grid'] }, 'view-switch'),
  demo('5. Change what it does', (v) => `Several can be on, and the last one stays on: ${v.join(', ')}`, { items: stages, value: ['todo'], multiple: true }),
)
