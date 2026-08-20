import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite config for the Sanjeevani frontend.
// The dev server proxies /api calls to the Express backend (Task 3)
// so the React app can call relative paths like "/api/v1/doctors".
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
