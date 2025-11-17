import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  css: {
        preprocessorOptions: {
          less: {
            modifyVars: {
              'font-family': "'Kantumruy Pro', 'KoHo', sans-serif",
            },
            javascriptEnabled: true,
          },
        },
      },
})
