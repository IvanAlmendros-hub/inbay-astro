/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        chocolate:         '#2C1810',
        'chocolate-light': '#3D2519',
        parchment:         '#FDF6EC',
        cream:             '#FEFAF4',
        terracotta:        '#C4622D',
        'terracotta-light':'#D4784A',
        amber:             '#E8A838',
        mocha:             '#7A3B1E',
        'rose-dust':       '#E8C4B0',
        'warm-gray':       '#A0826D',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body:    ['"DM Sans"', 'sans-serif'],
        label:   ['"DM Mono"', 'monospace'],
      },
      transitionDuration: { 400: '400ms' },
      keyframes: {
        marqueeScroll: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        heroReveal: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        marquee:      'marqueeScroll 36s linear infinite',
        'hero-reveal':'heroReveal 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s both',
      },
    },
  },
  plugins: [],
}
