import 'vuetify/styles'
import { createApp, h } from 'vue'
import { createVuetify } from 'vuetify'
import * as V from 'vuetify/components'
export default (el: any, dark: boolean, dialog: boolean) => createApp({ render: () => h(V.VApp, () => [h(V.VBtn, { color: 'primary' }, () => 'Save'), h(V.VBtn, { variant: 'outlined' }, () => 'Cancel'), h(V.VChip, () => 'New'), h(V.VCheckbox, { modelValue: true, label: 'Agree' }), h(V.VSwitch, { modelValue: true }), h(V.VTextField, { label: 'Email' }), h(V.VAlert, { type: 'success', text: 'Saved' }), h(V.VCard, { title: 'Title', text: 'Card' }), h(V.VTable, () => h('tbody', h('tr', h('td', 'A')))),
  dialog && h(V.VDialog, { modelValue: true, width: 480, 'onUpdate:modelValue': () => ((window as any).usClosed = true) }, () => h(V.VCard, { title: 'Edit' }, () => h(V.VCardText, () => h('div', { class: 'in-dialog' }))))]) }).use(createVuetify({ theme: { defaultTheme: dark ? 'dark' : 'light' } })).mount(el)
