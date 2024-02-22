module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
        poppins: ['Poppins', "sans-serif"]
      },
      backgroundSize: {
        'size-200': '150% 150%',
      },
      backgroundPosition: {
        'pos-0': '100% 100%',
        'pos-100': '50% 50%',
      },
      boxShadow: {
        lg: '0px 15px 50px -10px rgba(0, 0, 0, 0.45)',
        xl: '0px -7px 12.9px 5px rgba(255, 255, 255, 0.99)',
        xl2: '0px 1px 0px 0px rgba(0, 0, 0, 0.18)',
        xl3: '0px -1px 3px 0px rgba(0, 0, 0, 0.15)',
        xl4: '0px 1px 4px 0px rgba(0, 0, 0, 0.15) inset',
        xl5: '0px 4px 4px 0px rgba(0, 0, 0, 0.25)'
      },
      colors: {
        green: {
          100: 'rgba(76, 209, 55, 0.10)',
          200: '#4CD137',
          300: '#1DC037'
        },
        gray: {
          5: "#A4A4A4",
          10: '#C8CED9',
          15: 'rgba(31, 31, 31, 0.40)',
          20: 'rgba(31, 31, 31, 0.80)',
          30: 'rgba(31, 31, 31, 0.70)',
          40: '#F8F8F8',
          50: '#F5F6F8',
          60: '#848484',
          80: '#212529',
          90: '#939393',
          100: 'rgba(31, 31, 31, 0.40)',
          200: '#DCDDE1',
          300: '#ECEEF2',
          400: '#1F1F1F',
          500: '#1A1A1A',
          600: '#0A0A0A',

        },
        // background: linear-gradient(90deg, #30E3EA 0%, #6722FF 0.01%, #30E3EA 100%);
        red: '#EB4D4B',
        "light-red":"rgba(235, 77, 75, 0.15)",
        indigo: ' #6722FF',
        cyan: '#30E3EA',
        dark: '#B20A0A',
        secondary: '#603DFD'
      },
      padding: {
        '4.5': '18px',
        '3.5': '14px',
        '15': '60px'

      },
      margin: {
        '4.5': '18px',
        '7.5': '30px',
        '15': '60px'
      },
      gap: {
        '7.5': '30px'
      },
      fontSize: {
        '3xl': '28px',

        '4xl': '40px'
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
