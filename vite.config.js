import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        login: resolve(__dirname, 'pages/login.html'),
        dashboard: resolve(__dirname, 'pages/dashboard.html'),
        reports: resolve(__dirname, 'pages/reports.html'),
        inspectors: resolve(__dirname, 'pages/inspectors.html'),
        analytics: resolve(__dirname, 'pages/analytics.html'),
        notFound: resolve(__dirname, 'pages/404.html')
      }
    }
  }
});
