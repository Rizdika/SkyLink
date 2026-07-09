/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        latar: {
          utama: '#060a13',
          kartu:  'rgba(15, 23, 42, 0.45)',
          hover: 'rgba(20, 30, 55, 0.6)',
        },
        neon: {
          biru:   '#00d4ff',
          ungu:   '#7c3aed',
          redup:  'rgba(0, 212, 255, 0.15)',
        },
        status: {
          sukses:    '#22c55e',
          peringatan:'#f59e0b',
          gagal:     '#ef4444',
        },
        teks: {
          utama: '#f1f5f9',
          redup: '#94a3b8',
          mati:  '#475569',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        neon: '0 0 20px rgba(0, 212, 255, 0.15), 0 0 60px rgba(0, 212, 255, 0.05)',
        'neon-kuat': '0 0 30px rgba(0, 212, 255, 0.3), 0 0 80px rgba(0, 212, 255, 0.1)',
      },
      animation: {
        'pulsa-lambat': 'pulsa 4s ease-in-out infinite',
        'masuk-atas': 'masukAtas 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        pulsa: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        masukAtas: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
