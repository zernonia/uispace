import 'ant-design-vue/dist/reset.css'
import { createApp, h } from 'vue'
import * as A from 'ant-design-vue'
export default (el: any, dark: boolean, dialog: boolean) => createApp({ render: () => h(A.ConfigProvider, { theme: { algorithm: dark ? A.theme.darkAlgorithm : A.theme.defaultAlgorithm } }, () => [h(A.Button, { type: 'primary' }, () => 'Save'), h(A.Button, () => 'Cancel'), h(A.Tag, () => 'New'), h(A.Checkbox, { checked: true }, () => 'Agree'), h(A.Switch, { checked: true }), h(A.Input, { placeholder: 'Email' }), h(A.Alert, { message: 'Saved', type: 'success' }), h(A.Card, { title: 'Title' }, () => 'Card'),
  dialog && h(A.Modal, { open: true, onCancel: () => ((window as any).usClosed = true), title: 'Edit' }, () => h('div', { class: 'in-dialog' }))]) }).mount(el)
