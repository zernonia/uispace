import './flowbitesvelte.css'
import { mount } from 'svelte'
import C from './Flowbite.svelte'
export default (target: any, dark: boolean, dialog: boolean) => { document.documentElement.classList.toggle('dark', dark); mount(C, { target, props: { dialog } }) }
