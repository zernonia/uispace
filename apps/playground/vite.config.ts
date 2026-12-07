import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import react from '@vitejs/plugin-react'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import solid from 'vite-plugin-solid'

export default defineConfig({
  base: './',
  plugins: [
    vue(),
    react({ include: /src\/(motion|gestures)\/react\/.*\.tsx$/ }),
    svelte(),
    solid({ include: ['src/motion/solid/**', 'src/gestures/solid/**'] }),
  ],
  build: {
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 4000,
    rollupOptions: { input: { index: 'index.html', gestures: 'gestures.html' } },
  },
})
