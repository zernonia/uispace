<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import { useMagicKeys, useHotkey, useElementSize, useLocalStorage, useSpring, useMediaQuery, useDark, useNow } from '@uispace/vue'

const keys = useMagicKeys()
const hits = ref(0)
useHotkey('mod+k', () => hits.value++)
const box = useTemplateRef<HTMLDivElement>('box')
const size = useElementSize(box)
const count = useLocalStorage('ud-count', 0)
const spring = useSpring(0)
const wide = useMediaQuery('(min-width: 600px)')
const dark = useDark({ storageKey: 'ud-scheme' })
const now = useNow({ interval: 200 })
</script>

<template>
  <div class="ud">
    <p data-out="keys">{{ keys.pressed.join('+') }}</p>
    <p data-out="hotkey">{{ hits }}</p>
    <div ref="box" class="ud-box"><span data-out="width">{{ Math.round(size.width) }}</span></div>
    <button type="button" data-act="count" @click="count.set((c) => c + 1)">{{ count.state.value }}</button>
    <button type="button" data-act="spring" @click="spring.set(100)">Spring</button>
    <p data-out="spring">{{ Math.round(spring.state.value.value) }}</p>
    <p data-out="wide">{{ wide ? 'yes' : 'no' }}</p>
    <button type="button" data-act="dark" @click="dark.toggle()">Dark</button>
    <p data-out="dark">{{ String(dark.state.value.dark) }}</p>
    <p data-out="now">{{ now.getTime() }}</p>
  </div>
</template>
