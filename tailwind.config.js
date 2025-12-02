module.exports = {
  content: ['./*.html'],
  theme: {
    screens:{
      sm:'486px',
      md:'768px',
      lg:'976px',
      xl:'1440'


    },
    extend: {
      fontFamily: {
        sans: ['Josefin Sans','sans-serif'],
        alata: ['Alata']
      },
      letterSpacing:{
        widest:'.3em',
      },
    },
  },
  plugins: [],
}
