import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import { createApp, h } from 'vue'
import EP, * as E from 'element-plus'
export default (el: any, dark: boolean, dialog: boolean) => { document.documentElement.classList.toggle('dark', dark); createApp({ render: () => [h(E.ElButton, { type: 'primary' }, () => 'Save'), h(E.ElButton, () => 'Cancel'), h(E.ElTag, () => 'New'), h(E.ElCheckbox, { modelValue: true, label: 'Agree' }), h(E.ElSwitch, { modelValue: true }), h(E.ElInput, { placeholder: 'Email' }), h(E.ElAlert, { title: 'Saved', type: 'success' }), h(E.ElCard, { header: 'Title' }, () => 'Card'),
  dialog && h(E.ElDialog, { modelValue: true, 'onUpdate:modelValue': () => ((window as any).usClosed = true), title: 'Edit', width: 480 }, () => h('div', { class: 'in-dialog' }))] }).use(EP).mount(el) }
