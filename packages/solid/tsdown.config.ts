import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts'],
  format: 'esm',
  dts: true,
  external: [/^@uiverse\//, /^react/, /^vue/, /^solid-js/, /^@solidjs\//, /^@solid-primitives\//],
})
