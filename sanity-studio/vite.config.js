import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    host: true,
    port: 3333,
    strictPort: true,
    allowedHosts: 'all', // Disable host checking
    hmr: {
      clientPort: 443,
      protocol: 'wss',
    },
  },
})

