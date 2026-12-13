import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts', 'src/gl.ts', 'src/shader-background.ts', 'src/three/effect.ts', 'src/three/glsl.ts', 'src/three/shade.ts', 'src/three/text.ts', 'src/aurora.ts', 'src/starfield.ts', 'src/dot-field.ts', 'src/wave-lines.ts', 'src/halftone.ts', 'src/galaxy.ts', 'src/nebula.ts', 'src/flow-lines.ts', 'src/silk.ts', 'src/constellation.ts', 'src/topography.ts', 'src/gradient-mesh.ts', 'src/bubbles.ts', 'src/voxel-wave.ts', 'src/sand-dunes.ts', 'src/neon-grid.ts', 'src/fireflies.ts', 'src/lanterns.ts', 'src/sakura.ts', 'src/ripple-rings.ts'],
  format: 'esm',
  dts: true,
  unbundle: true,
  external: [/^animejs/, /^@ui-sdk\//, /^@uispace\//, /^three/],
})
