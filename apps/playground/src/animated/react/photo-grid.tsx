/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PhotoGrid } from '@registry/react/photo-grid'
import { useLog } from '../../components/react/log'
import { zoomImage, photos } from '../items'

export function Example() {
  const log = useLog()
  return (
    <PhotoGrid heading={'Seven days in Morocco'} subheading={'A photo story.'} cover={zoomImage} coverAlt={'A spice stall in the souk'} photos={photos} story={'Marrakesh, early morning: the souk before the crowds. Hover the photo to look closer.'} onOpen={(e) => log(`Opened ${e.id}`)} />
  )
}
