import '@angular/compiler'
import { createApp } from 'vue'
import { mount } from 'svelte'
import { render } from '@solidjs/web'
import { createComponent } from '@solidjs/web'
import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import { bootstrapApplication } from '@angular/platform-browser'
import { enableProdMode } from '@angular/core'
import VueDemo from './vue/Demo.vue'
import SvelteDemo from './svelte/Demo.svelte'
import SolidDemo from './solid/Demo'
import ReactDemo from './react/Demo'
import { AngularDemo } from './angular/Demo'
import { mountWc } from './wc/demo'

const $ = (id: string) => document.getElementById(id)!
createRoot($('react')).render(createElement(ReactDemo))
createApp(VueDemo).mount('#vue')
mount(SvelteDemo, { target: $('svelte') })
render(() => createComponent(SolidDemo, {}), $('solid'))
enableProdMode()
bootstrapApplication(AngularDemo as any).catch((e) => console.error(e))
mountWc($('wc'))
