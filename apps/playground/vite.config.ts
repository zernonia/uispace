import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import react from '@vitejs/plugin-react'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import solid from '@solidjs/vite-plugin'

export default defineConfig({
  base: './',
  plugins: [
    vue(),
    react({ include: /src\/(motion|gestures|components)\/react\/.*\.tsx$/ }),
    svelte(),
    // @ui-sdk/solid ships JSX (.jsx in dist), so Solid's compiler must see it too.
    solid({ include: ['src/motion/solid/**', 'src/gestures/solid/**', 'src/components/solid/**', /@ui-sdk\/solid\/dist\/.*\.jsx$/], exclude: [] }),
  ],
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 4000,
    rollupOptions: { input: { index: 'index.html', gestures: 'gestures.html', components: 'components.html' } },
  },
})
