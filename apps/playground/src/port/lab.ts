// The page the Port skill's checks run on (skills/uispace-port/references/page.md): port.html?fw=vue
import { MOUNTS, type Mounted } from './mounts'

const { mount } = await MOUNTS[new URLSearchParams(location.search).get('fw')!]()
const given = (props: any) => ({ label: 'Guests', ...props, onChange: (v: unknown) => { lab.events.push(v); lab.onEvent?.(v) } })
let first: Mounted
const lab: any = {
  events: [],
  async start(props: any) { first = await mount(document.getElementById('a')!, given(props)) },
  async second(props: any) { await mount(document.getElementById('b')!, { label: 'Rooms', ...props }) },
  set: (props: any) => first.set(given(props)),
  remove: () => first.remove(),
  ready: true,
}
;(window as any).lab = lab
