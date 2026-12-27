import 'quasar/dist/quasar.css'
import { createApp, h } from 'vue'
import * as Q from 'quasar'
export default (el: any, dark: boolean, dialog: boolean) => { createApp({ render: () => [h(Q.QBtn, { color: 'primary', label: 'Save' }), h(Q.QBtn, { outline: true, label: 'Cancel' }), h(Q.QChip, () => 'New'), h(Q.QCheckbox, { modelValue: true, label: 'Agree' }), h(Q.QToggle, { modelValue: true }), h(Q.QInput, { modelValue: '', label: 'Email', outlined: true }), h(Q.QBanner, () => 'Saved'), h(Q.QCard, () => h(Q.QCardSection, () => 'Card')),
  dialog && h(Q.QDialog, { modelValue: true, 'onUpdate:modelValue': () => ((window as any).usClosed = true) }, () => h(Q.QCard, { style: 'width:480px;padding:24px' }, () => h('div', { class: 'in-dialog' })))] }).use(Q.Quasar as any, { config: { dark } }).mount(el) }
