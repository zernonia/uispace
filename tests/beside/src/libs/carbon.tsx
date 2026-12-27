import '@carbon/styles/css/styles.css'
import { createRoot } from 'react-dom/client'
import { Theme, Button, TextInput, Tile, Tag, Checkbox, InlineNotification, Modal, Toggle } from '@carbon/react'
export default (el: any, dark: boolean, dialog: boolean) => createRoot(el).render(<Theme theme={dark ? 'g100' : 'white'}>
  <Button>Save</Button> <Button kind="secondary">Cancel</Button> <Tag>New</Tag><Checkbox id="c" defaultChecked labelText="Agree" /><Toggle id="t" defaultToggled labelText="On" /><TextInput id="e" labelText="Email" /><InlineNotification kind="success" title="Saved" /><Tile><h3>Title</h3></Tile>
  {dialog && <Modal open onRequestClose={() => ((window as any).usClosed = true)} modalHeading="Edit" primaryButtonText="Ok"><div className="in-dialog" /></Modal>}</Theme>)
