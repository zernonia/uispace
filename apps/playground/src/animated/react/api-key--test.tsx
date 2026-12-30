/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { ApiKey } from '@registry/react/api-key'
import { useLog } from '../../components/react/log'
import { keyFromServer } from '../items'

export function Example() {
  const log = useLog()
  const [key, setKey] = useState('sk_test_4eC39HqLyjWDarjtT1zdp7dc')
  return (
    <ApiKey value={key} name={'Test key'} created={'Created today · never used'} keyPrefix={'sk_test_'} onRotate={(e) => { setKey(keyFromServer(e.previous)); log('Rolled a new key') }} onCopy={(e) => log('Copied the key')} />
  )
}
