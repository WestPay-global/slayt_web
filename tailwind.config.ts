import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    '*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        cyan: 'hsl(var(--cyan))',
        navy: '#003755',
        teal: '#33E4C6',
               'light-teal': 'hsl(var(--light-teal))',
        blue: '#12A0F5',
        white: '#FFFFFF',
        muted_foreground: '#798185',
        // Launch Dec 2026 tokens (Figma "Slayt Web – Launch Dec 2026").
        brand: {
          navy: '#0B2E4E',
          'navy-deep': '#071F36',
          blue: '#1EA5FC',
          teal: '#33E4C6',
          'teal-ink': '#12B89C',
        },
        ink: {
          primary: '#0B2E4E',
          secondary: '#4A6178',
          muted: '#7A8CA0',
          'on-dark': '#B9CCDF',
        },
        surface: {
          page: '#F5F9FD',
          'tint-blue': '#E6F5FF',
          'tint-teal': '#E3FBF6',
        },
        line: {
          subtle: '#DDE7F0',
        },
      },
      fontFamily: {
  sans: ["-apple-system", "BlinkMacSystemFont", "SF Pro Display", "SF Pro Text", "system-ui", "sans-serif"],
  smooch: ["var(--font-smooch)", "serif"],
},
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        // Transform only: above-the-fold text paints at full opacity on the
        // first frame (no hidden H1 until hydration).
        'hero-rise': {
          from: { transform: 'translateY(16px)' },
          to: { transform: 'none' },
        },
        // Idle loops use the standalone `translate`/`rotate` properties so they
        // stack on top of an element's own Tailwind transform (e.g. rotate-6).
        'float': {
          '0%, 100%': { translate: '0 0' },
          '50%': { translate: '0 -10px' },
        },
        'sway': {
          '0%, 100%': { rotate: '-3deg' },
          '50%': { rotate: '3deg' },
        },
        'wave': {
          '0%, 60%, 100%': { rotate: '0deg' },
          '10%, 30%': { rotate: '-6deg' },
          '20%, 40%': { rotate: '6deg' },
        },
        'coin-spin': {
          '0%, 100%': { translate: '0 0', rotate: '0deg' },
          '50%': { translate: '0 -8px', rotate: '12deg' },
        },
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'sway': 'sway 5s ease-in-out infinite',
        'wave': 'wave 3.5s ease-in-out infinite',
        'coin-spin': 'coin-spin 3.2s ease-in-out infinite',
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'hero-rise': 'hero-rise .6s cubic-bezier(.2,.7,.2,1) both',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
export default config
