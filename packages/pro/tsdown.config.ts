import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts', 'src/gl.ts', 'src/aurora.ts', 'src/particle-text.ts', 'src/globe.ts', 'src/metaballs.ts', 'src/dot-field.ts', 'src/shader-background.ts', 'src/wave-lines.ts', 'src/orb.ts', 'src/halftone.ts', 'src/cursor-trail.ts', 'src/starfield.ts', 'src/three/effect.ts', 'src/three/glsl.ts', 'src/glass-blob.ts', 'src/iridescent-knot.ts', 'src/particle-morph.ts', 'src/synth-terrain.ts', 'src/silk.ts', 'src/warp-tunnel.ts', 'src/crystal.ts', 'src/galaxy.ts', 'src/breathing-sphere.ts', 'src/neon-grid.ts', 'src/hologram-card.ts', 'src/gradient-mesh.ts', 'src/caustics.ts', 'src/voronoi.ts', 'src/plasma.ts', 'src/ink-smoke.ts', 'src/liquid-chrome.ts', 'src/kaleidoscope.ts', 'src/ripple-rings.ts', 'src/dna-helix.ts', 'src/black-hole.ts', 'src/code-rain.ts', 'src/topography.ts', 'src/fireflies.ts', 'src/light-ribbons.ts', 'src/low-poly-planet.ts', 'src/god-rays.ts', 'src/dither-gradient.ts', 'src/julia-fractal.ts', 'src/bar-field.ts', 'src/nebula.ts', 'src/truchet.ts', 'src/flow-lines.ts', 'src/rain-glass.ts', 'src/flames.ts', 'src/hex-grid.ts', 'src/bubbles.ts', 'src/ocean.ts', 'src/plasma-ball.ts', 'src/ferrofluid.ts'],
  format: 'esm',
  dts: true,
  unbundle: true,
  external: [/^animejs/, /^@ui-sdk\//, /^@uiverse\//, /^three/],
})
