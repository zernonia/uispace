import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts', 'src/particle-text.ts', 'src/globe.ts', 'src/metaballs.ts', 'src/orb.ts', 'src/cursor-trail.ts', 'src/glass-blob.ts', 'src/iridescent-knot.ts', 'src/particle-morph.ts', 'src/synth-terrain.ts', 'src/warp-tunnel.ts', 'src/crystal.ts', 'src/breathing-sphere.ts', 'src/hologram-card.ts', 'src/caustics.ts', 'src/voronoi.ts', 'src/plasma.ts', 'src/ink-smoke.ts', 'src/liquid-chrome.ts', 'src/kaleidoscope.ts', 'src/dna-helix.ts', 'src/black-hole.ts', 'src/code-rain.ts', 'src/light-ribbons.ts', 'src/low-poly-planet.ts', 'src/god-rays.ts', 'src/dither-gradient.ts', 'src/julia-fractal.ts', 'src/bar-field.ts', 'src/truchet.ts', 'src/rain-glass.ts', 'src/flames.ts', 'src/hex-grid.ts', 'src/ocean.ts', 'src/plasma-ball.ts', 'src/ferrofluid.ts', 'src/horizon-sun.ts', 'src/point-wave.ts', 'src/glass-cubes.ts', 'src/cloth-flag.ts', 'src/gel-button.ts', 'src/ringed-planet.ts', 'src/jelly-cube.ts', 'src/tornado.ts', 'src/snow-globe.ts', 'src/shatter-sphere.ts', 'src/sound-sphere.ts', 'src/bird-flock.ts', 'src/isometric-city.ts', 'src/neon-rings.ts', 'src/jellyfish.ts', 'src/torii-dusk.ts', 'src/lighthouse.ts', 'src/desk-lamp.ts', 'src/paper-boat.ts', 'src/retro-tv.ts', 'src/vinyl-player.ts', 'src/puzzle-cube.ts', 'src/hourglass.ts', 'src/origami-crane.ts', 'src/voxel-text.ts', 'src/neon-sign.ts', 'src/arcade-button.ts', 'src/keycaps.ts', 'src/card-fan.ts', 'src/coin-flip.ts', 'src/dice-roll.ts', 'src/orrery.ts', 'src/lava-lamp.ts', 'src/gear-train.ts', 'src/pendulum-wave.ts'],
  format: 'esm',
  dts: true,
  unbundle: true,
  external: [/^animejs/, /^@ui-sdk\//, /^@uispace\//, /^three/],
})
