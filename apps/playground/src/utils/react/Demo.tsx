/** @jsxImportSource react */
import { useRef, useState } from 'react'
import { useMagicKeys, useHotkey, useElementSize, useLocalStorage, useSpring, useMediaQuery, useDark, useNow } from '@uispace/react'

export default function Demo() {
  const keys = useMagicKeys()
  const [hits, setHits] = useState(0)
  useHotkey('mod+k', () => setHits((h) => h + 1))
  const box = useRef<HTMLDivElement>(null)
  const size = useElementSize(box)
  const count = useLocalStorage('ud-count', 0)
  const spring = useSpring(0)
  const wide = useMediaQuery('(min-width: 600px)')
  const dark = useDark({ storageKey: 'ud-scheme' })
  const now = useNow({ interval: 200 })
  return (
    <div className="ud">
      <p data-out="keys">{keys.pressed.join('+')}</p>
      <p data-out="hotkey">{hits}</p>
      <div className="ud-box" ref={box}><span data-out="width">{Math.round(size.width)}</span></div>
      <button type="button" data-act="count" onClick={() => count.set((c) => c + 1)}>{count.state}</button>
      <button type="button" data-act="spring" onClick={() => spring.set(100)}>Spring</button>
      <p data-out="spring">{Math.round(spring.state.value)}</p>
      <p data-out="wide">{wide ? 'yes' : 'no'}</p>
      <button type="button" data-act="dark" onClick={dark.toggle}>Dark</button>
      <p data-out="dark">{String(dark.state.dark)}</p>
      <p data-out="now">{now.getTime()}</p>
    </div>
  )
}
