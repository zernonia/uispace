import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts', 'src/motion.ts', 'src/layout.ts', 'src/physics.ts', 'src/gestures/index.ts', 'src/components/swipe-deck.ts', 'src/components/sheet.ts', 'src/components/lightbox.ts', 'src/components/number-ticker.ts', 'src/components/dock.ts', 'src/components/toaster.ts'],
  format: 'esm',
  dts: true,
  unbundle: true,
  external: [/^animejs/, /^@ui-sdk\//],
})
