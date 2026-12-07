import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts', 'src/gl.ts', 'src/aurora.ts', 'src/particle-text.ts', 'src/globe.ts', 'src/metaballs.ts', 'src/dot-field.ts', 'src/shader-background.ts', 'src/wave-lines.ts', 'src/orb.ts', 'src/halftone.ts', 'src/cursor-trail.ts', 'src/starfield.ts'],
  format: 'esm',
  dts: true,
  unbundle: true,
  external: [/^animejs/, /^@ui-sdk\//, /^@uiverse\//],
})
