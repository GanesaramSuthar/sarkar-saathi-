/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        saathi: {
          yellow: {
            DEFAULT: '#F5B91B',
            light: '#FDE047',
            hover: '#E5A912',
            pale: '#FEF9C3',
            border: '#FACC15',
          },
          navy: {
            DEFAULT: '#172554',
            light: '#1E3A8A',
            dark: '#0F172A',
            hover: '#1E293B',
          },
          bg: '#FAFAF7',
          card: '#FFFFFF',
          text: '#222222',
          muted: '#555555',
          border: '#E5E7EB',
          green: {
            DEFAULT: '#16834A',
            light: '#DCFCE7',
            dark: '#14532D',
          },
          amber: {
            DEFAULT: '#D97706',
            light: '#FEF3C7',
          },
          red: {
            DEFAULT: '#DC2626',
            light: '#FEE2E2',
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 8px -1px rgba(0, 0, 0, 0.06), 0 1px 4px -1px rgba(0, 0, 0, 0.04)',
        'card': '0 4px 14px 0 rgba(0, 0, 0, 0.05)',
        'elevated': '0 10px 25px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04)',
        'golden': '0 4px 15px rgba(245, 185, 27, 0.25)',
      }
    },
  },
  plugins: [],
}
