import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' → bản build chạy được ở GitHub Pages (thư mục con) lẫn mở thẳng file
export default defineConfig({ plugins: [react()], base: './', build: { chunkSizeWarningLimit: 900 } });
