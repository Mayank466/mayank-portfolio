/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        sans: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
        'surface-alt': 'var(--bg-surface-alt)',
        'surface-bar': 'var(--bg-bar)',
        ink: 'var(--text-primary)',
        muted: 'var(--text-muted)',
        line: 'var(--border-color)',
        'line-subtle': 'var(--border-subtle)',
        vermilion: 'var(--accent-vermilion)',
        acid: 'var(--accent-green)',
        cobalt: 'var(--accent-cobalt)',
        amber: 'var(--accent-amber)',
      },
      boxShadow: {
        os: '4px 4px 0px var(--shadow-color)',
        'os-sm': '2px 2px 0px var(--shadow-color)',
        'os-inactive': '3px 3px 0px var(--shadow-inactive)',
        'os-none': '0px 0px 0px transparent',
      },
      transitionTimingFunction: {
        mech: 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
  plugins: [],
};
