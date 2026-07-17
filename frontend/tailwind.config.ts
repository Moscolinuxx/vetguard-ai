import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/app/**/*.{js,ts,jsx,tsx}', './src/components/**/*.{js,ts,jsx,tsx}', './src/lib/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {
    colors: {
      background: '#f6faf8', surface: '#ffffff', muted: '#eef5f2', border: '#d8e4e0', ink: '#15201d', subtext: '#596966',
      primary: '#006b5f', primaryDark: '#004e47', primarySoft: '#ddf7f2', amber: '#9a6400', amberSoft: '#fff0d8', danger: '#ba1a1a', dangerSoft: '#ffdad6', success: '#0b7a53', successSoft: '#dcfce7'
    },
    boxShadow: { card: '0 16px 45px rgba(0, 80, 73, 0.08)', soft: '0 8px 22px rgba(21,32,29,0.06)' },
    borderRadius: { card: '1.5rem' }
  }},
  plugins: []
};
export default config;
