/** @jsxImportSource @solidjs/web */
import { render } from '@solidjs/web'
import { Dialog } from '@kobalte/core/dialog'; import { Checkbox } from '@kobalte/core/checkbox'
export default (el: any, _: boolean, dialog: boolean) => render(() => <><Checkbox defaultChecked><Checkbox.Input /><Checkbox.Control /><Checkbox.Label>Agree</Checkbox.Label></Checkbox>
  {dialog && <Dialog defaultOpen><Dialog.Portal><Dialog.Content style={{ position: 'fixed', top: '80px', left: '300px', width: '460px', padding: '24px', background: '#fff', 'z-index': 50 }}><Dialog.Title>Edit</Dialog.Title><div class="in-dialog" /></Dialog.Content></Dialog.Portal></Dialog>}</>, el)
