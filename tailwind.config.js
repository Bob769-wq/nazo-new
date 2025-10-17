/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        'media-screen-87.5rem': '1400px',
        'media-screen-75rem': '1200px',
        'media-screen-62rem': '992px',
        'media-screen-36rem': '576px',
      },
      colors: {
        'menu-hover': '#F4F5F7',
        'list-color': '#888',
        'tag-bg': '#fad7d2',
        'tag-text-color': '#dc2626',
        'hover-button': '#7a6967',
        'footer-bg': '#a7a9a9',
        'copyright-bg': '#595757',
        'mobile-footer': '#f5f5f5',
        'menu-sub-list': '#e5e7eb',
      },
      maxWidth: {
        1400: '87.5rem',
        1200: '75rem',
        992: '62rem',
      },
      spacing: {
        'mobile-footer-height': '2.625rem',
      },
      maxHeight: {
        800: '50rem',
        2000: '125rem',
      },
    },
  },
  plugins: [],
};
