// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { AppLauncher } from '@registry/solid/app-launcher'
import { useLog } from '../../components/solid/log'
import { apps, actions } from '../items'

export function Example() {
  const log = useLog()
  return (
    <AppLauncher heading={'Your desktop'} subheading={'Open an app from the dock.'} apps={apps} actions={actions} onOpen={(e) => log(`Opened ${e.id}`)} />
  )
}
