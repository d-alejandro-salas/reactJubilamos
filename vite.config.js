import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  ssr: {
    // Evita error CJS/ESM de react-helmet-async al prerenderizar en Node
    noExternal: ['react-helmet-async'],
  },
});
