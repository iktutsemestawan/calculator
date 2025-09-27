import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Ambil nama repositori Anda dari GitHub (otomatis dari GitHub Actions)
const repoName = 'calculator'; // 🎯 GANTI dengan NAMA REPO Anda

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Konfigurasi wajib untuk GitHub Pages (URL base)
  base: `/${repoName}/`, 
});