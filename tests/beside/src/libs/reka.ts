import { createApp, h } from 'vue'
import { DialogRoot, DialogPortal, DialogOverlay, DialogContent, DialogTitle, DialogDescription, CheckboxRoot, CheckboxIndicator, SwitchRoot, SwitchThumb } from 'reka-ui'
export default (el: any, _: boolean, dialog: boolean) => createApp({ render: () => [h(CheckboxRoot, { modelValue: true }, () => h(CheckboxIndicator, () => 'x')), h(SwitchRoot, () => h(SwitchThumb)),
  dialog && h(DialogRoot, { open: true, 'onUpdate:open': () => ((window as any).usClosed = true) }, () => h(DialogPortal, () => [h(DialogOverlay), h(DialogContent, { style: 'position:fixed;top:80px;left:300px;width:460px;padding:24px;background:#fff;z-index:50' }, () => [h(DialogTitle, () => 'Edit'), h(DialogDescription, () => 'Phone'), h('div', { class: 'in-dialog' })])]))] }).mount(el)
