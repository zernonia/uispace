import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts', 'src/motion.ts', 'src/layout.ts', 'src/physics.ts', 'src/gestures/index.ts', 'src/components/swipe-deck.ts', 'src/components/sheet.ts', 'src/components/lightbox.ts', 'src/components/number-ticker.ts', 'src/components/dock.ts', 'src/components/toaster.ts', 'src/follow.ts', 'src/components/magnetic.ts', 'src/components/tilt-card.ts', 'src/components/text-reveal.ts', 'src/components/marquee.ts', 'src/components/pill-tabs.ts', 'src/components/spotlight.ts', 'src/components/coverflow.ts', 'src/components/confetti.ts'],
  format: 'esm',
  dts: true,
  unbundle: true,
  external: [/^animejs/, /^@ui-sdk\//],
})
