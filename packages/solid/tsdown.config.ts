import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts', 'src/agent.ts'],
  format: 'esm',
  dts: true,
  external: [/^@uispace\//, /^react/, /^vue/, /^solid-js/, /^@solidjs\//, /^@solid-primitives\//],
})
