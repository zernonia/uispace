import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts', 'src/motion.ts', 'src/layout.ts', 'src/physics.ts', 'src/gestures/index.ts', 'src/components/swipe-deck.ts', 'src/components/sheet.ts', 'src/components/lightbox.ts', 'src/components/number-ticker.ts', 'src/components/dock.ts', 'src/components/toaster.ts', 'src/follow.ts', 'src/store.ts', 'src/components/progress-ring.ts', 'src/components/typewriter.ts', 'src/components/scramble-text.ts', 'src/components/ripple.ts', 'src/components/theme-toggle.ts', 'src/components/avatar-stack.ts', 'src/components/shine-border.ts', 'src/components/steps.ts', 'src/components/todo-check.ts', 'src/components/compare-slider.ts', 'src/components/expanding-search.ts', 'src/components/sortable-list.ts', 'src/components/hover-preview.ts', 'src/components/flip-clock.ts', 'src/components/radial-menu.ts', 'src/components/magnetic.ts', 'src/components/tilt-card.ts', 'src/components/text-reveal.ts', 'src/components/marquee.ts', 'src/components/pill-tabs.ts', 'src/components/spotlight.ts', 'src/components/coverflow.ts', 'src/components/confetti.ts'],
  format: 'esm',
  dts: true,
  unbundle: true,
  external: [/^animejs/, /^@ui-sdk\//],
})
