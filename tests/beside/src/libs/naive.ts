import { createApp, h } from 'vue'
import * as N from 'naive-ui'
export default (el: any, dark: boolean, dialog: boolean) => createApp({ render: () => h(N.NConfigProvider, { theme: dark ? N.darkTheme : null }, () => [h(N.NGlobalStyle), h(N.NButton, { type: 'primary' }, () => 'Save'), h(N.NButton, () => 'Cancel'), h(N.NTag, () => 'New'), h(N.NCheckbox, { checked: true }, () => 'Agree'), h(N.NSwitch, { value: true }), h(N.NInput, { placeholder: 'Email' }), h(N.NAlert, { type: 'success' }, () => 'Saved'), h(N.NCard, { title: 'Title' }, () => 'Card'),
  dialog && h(N.NModal, { show: true, 'onUpdate:show': () => ((window as any).usClosed = true), preset: 'card', title: 'Edit', style: 'width:480px' }, () => h('div', { class: 'in-dialog' }))]) }).mount(el)
