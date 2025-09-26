import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': '/src',
    }
  },
  server: {
    host: '0.0.0.0', // Exposes the server to the network
port: 3000, // Sets the desired port
strictPort: true // Ensures the server exits if the port is in use
  }
})
