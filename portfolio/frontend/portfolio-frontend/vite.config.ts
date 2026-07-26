import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  /** Origin of THIS portfolio Laravel app only (no /api suffix). Default 8000 — if another app uses 8000, set VITE_DEV_PROXY_TARGET. */
  const laravelOrigin =
    env.VITE_DEV_PROXY_TARGET?.trim() || 'http://127.0.0.1:8000'

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      proxy: {
        '/api': {
          target: laravelOrigin,
          changeOrigin: true,
        },
      },
    },
  }
})
