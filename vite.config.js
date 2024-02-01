import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'; // Make sure to import the path module

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      components: path.resolve(__dirname, './src/components'),
      layouts: path.resolve(__dirname, './src/layouts'),
      pages: path.resolve(__dirname, './src/pages'),
      Icons: path.resolve(__dirname, './src/Icons'),
      context: path.resolve(__dirname, './src/context'),




      // Add other aliases here
    },
  },
})
