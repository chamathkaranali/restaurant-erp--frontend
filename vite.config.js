import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // frontend එකෙන් '/api' වලින් පටන් ගන්න හැම request එකක්ම 
      // කෙලින්ම backend එකේ url එකට redirect කරනවා
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});