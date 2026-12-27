import { createRoot } from 'react-dom/client'
import { Dialog } from '@base-ui/react/dialog'; import { Checkbox } from '@base-ui/react/checkbox'; import { Switch } from '@base-ui/react/switch'; import { Input } from '@base-ui/react/input'
const c = { position: 'fixed', top: 80, left: 300, width: 460, padding: 24, background: '#fff', zIndex: 50 } as any
export default (el: any, _: boolean, dialog: boolean) => createRoot(el).render(<><Checkbox.Root defaultChecked><Checkbox.Indicator>x</Checkbox.Indicator></Checkbox.Root><Switch.Root><Switch.Thumb /></Switch.Root><Input placeholder="Email" />
  {dialog && <Dialog.Root defaultOpen><Dialog.Portal><Dialog.Popup style={c}><Dialog.Title>Edit</Dialog.Title><div className="in-dialog" /></Dialog.Popup></Dialog.Portal></Dialog.Root>}</>)
