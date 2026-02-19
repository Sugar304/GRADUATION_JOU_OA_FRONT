import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueJsx()
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    host: '0.0.0.0',
    port: 320,
    open: true,
    proxy: {
      '/hoperun': {
        target: 'http://localhost:9099',
        //↑↑↑↑↑正式服↑↑↑↑↑
        // target: 'http://localhost:9200',
        //↑↑↑↑↑测试服↑↑↑↑↑
        ws: true,
        changeOrigin: true,
        rewrite: (path: string) => {
          return path;
        }
      }
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern'
      }
    }
  }
})

