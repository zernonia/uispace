// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSignContract, type SignContractElement } from '@registry/web/sign-contract'
import { log } from '../../components/web/log'
import { contractTerms } from '../items'

export function mount(root: HTMLElement) {
  defineSignContract()

  const el = document.createElement('us-sign-contract') as SignContractElement
  const apply = () => {
    el.heading = 'One signature away'
    el.subheading = ''
    el.title = 'Contractor agreement — Northwind'
    el.terms = contractTerms
  }
  apply()

  el.addEventListener('sign', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Signed by ${e.name}`)
  })
  root.append(el)
}
