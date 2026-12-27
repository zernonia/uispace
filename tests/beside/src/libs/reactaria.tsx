import { createRoot } from 'react-dom/client'
import { Button, Input, TextField, Label, Modal, ModalOverlay, Dialog, Heading, Switch } from 'react-aria-components'
const c = { position: 'fixed', top: 80, left: 300, width: 460, padding: 24, background: '#fff', zIndex: 50 } as any
export default (el: any, _: boolean, dialog: boolean) => createRoot(el).render(<><Button>Save</Button><TextField><Label>Email</Label><Input /></TextField><Switch>On</Switch>
  {dialog && <ModalOverlay isOpen onOpenChange={() => ((window as any).usClosed = true)}><Modal style={c}><Dialog><Heading slot="title">Edit</Heading><div className="in-dialog" /></Dialog></Modal></ModalOverlay>}</>)
