import { createRoot } from 'react-dom/client'
import { Dialog } from '@ark-ui/react/dialog'; import { Portal } from '@ark-ui/react/portal'; import { Checkbox } from '@ark-ui/react/checkbox'
const c = { position: 'fixed', top: 80, left: 300, width: 460, padding: 24, background: '#fff', zIndex: 50 } as any
export default (el: any, _: boolean, dialog: boolean) => createRoot(el).render(<><Checkbox.Root defaultChecked><Checkbox.Control>x</Checkbox.Control><Checkbox.Label>Agree</Checkbox.Label><Checkbox.HiddenInput /></Checkbox.Root>
  {dialog && <Dialog.Root open onOpenChange={() => ((window as any).usClosed = true)}><Portal><Dialog.Positioner><Dialog.Content style={c}><Dialog.Title>Edit</Dialog.Title><div className="in-dialog" /></Dialog.Content></Dialog.Positioner></Portal></Dialog.Root>}</>)
