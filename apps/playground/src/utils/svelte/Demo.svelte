<script lang="ts">
  import { useMagicKeys, useHotkey, useElementSize, useLocalStorage, useSpring, useMediaQuery, useDark, useNow } from '@uispace/svelte'

  const keys = useMagicKeys()
  let hits = $state(0)
  useHotkey('mod+k', () => hits++)
  let box = $state<HTMLDivElement>()
  const size = useElementSize(() => box)
  const count = useLocalStorage('ud-count', 0)
  const spring = useSpring(0)
  const wide = useMediaQuery('(min-width: 600px)')
  const dark = useDark({ storageKey: 'ud-scheme' })
  const now = useNow({ interval: 200 })
</script>

<div class="ud">
  <p data-out="keys">{keys.current.pressed.join('+')}</p>
  <p data-out="hotkey">{hits}</p>
  <div bind:this={box} class="ud-box"><span data-out="width">{Math.round(size.current.width)}</span></div>
  <button type="button" data-act="count" onclick={() => count.set((c) => c + 1)}>{count.state.current}</button>
  <button type="button" data-act="spring" onclick={() => spring.set(100)}>Spring</button>
  <p data-out="spring">{Math.round(spring.state.current.value)}</p>
  <p data-out="wide">{wide.current ? 'yes' : 'no'}</p>
  <button type="button" data-act="dark" onclick={() => dark.toggle()}>Dark</button>
  <p data-out="dark">{String(dark.state.current.dark)}</p>
  <p data-out="now">{now.current.getTime()}</p>
</div>
