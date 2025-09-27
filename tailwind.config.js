/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // 🎯 Blok ini adalah tempat Anda harus menambahkan kode
      animation: {
        'spin-slow': 'spin 15s linear infinite', // Animasi putar yang sangat lambat
      },
      // Secara teknis, keyframes 'spin' sudah ada di Tailwind,
      // tetapi menambahkannya di sini akan memastikan kompatibilitas jika Anda ingin mengubahnya.
      keyframes: {
        spin: {
          to: { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
}