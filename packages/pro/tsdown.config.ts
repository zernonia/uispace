import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts', 'src/gl.ts', 'src/aurora.ts', 'src/particle-text.ts', 'src/globe.ts', 'src/metaballs.ts', 'src/dot-field.ts'],
  format: 'esm',
  dts: true,
  unbundle: true,
  external: [/^animejs/, /^@ui-sdk\//, /^@uiverse\//],
})
