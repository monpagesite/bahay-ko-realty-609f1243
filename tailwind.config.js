/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1A3A52',       // Deep navy
        secondary: '#F8F6F2',     // Warm cream
        accent: '#D4A574',        // Muted gold
        background: '#FFFFFF',    // Pure white
        surface: '#F8F6F2',       // Warm cream surface
        text: '#2C2C2C',          // Near black
        'text-muted': '#6B7280',  // Medium gray
        border: '#E5E3DD',        // Soft warm gray
        success: '#059669',       // Emerald green
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['DM Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.02em',
      },
      lineHeight: {
        'extra-tight': '1.1',
      },
      transitionDuration: {
        '600': '600ms',
        '800': '800ms',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
