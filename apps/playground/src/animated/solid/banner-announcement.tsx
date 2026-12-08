// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { BannerAnnouncement } from '@registry/solid/banner-announcement'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <BannerAnnouncement tag={'New'} text={'Twenty new blocks just landed, from pricing sliders to cookie notices.'} link={'See what’s new'} onAction={(e) => log('Opened the announcement')} onDismiss={(e) => log('Dismissed')} />
  )
}
