import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        comic: {
          red: '#FF0000',
          blue: '#0066FF',
          yellow: '#FFFF00',
          black: '#000000',
          white: '#FFFFFF',
          paper: '#F5E6D3',
        },
      },
      fontFamily: {
        comic: ['Comic Sans MS', 'cursive'],
      },
    },
  },
  plugins: [],
};
export default config;