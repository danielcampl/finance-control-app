// As cores vêm das variáveis --c-* de src/styles/global.css, que mudam
// conforme o tema (escuro/claro). Para alterar uma cor, edite lá.
const token = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: token("canvas"),            // fundo da página
        surface: {
          DEFAULT: token("surface"),        // cards, barra de navegação
          raised: token("surface-raised"),  // inputs, item ativo, hover
        },
        line: token("line"),                // bordas e divisórias
        ink: {
          DEFAULT: token("ink"),            // texto principal
          muted: token("ink-muted"),        // texto secundário
          subtle: token("ink-subtle"),      // placeholders, legendas
        },
        accent: {
          DEFAULT: token("accent"),         // laranja de destaque
          hover: token("accent-hover"),
        },
        success: token("success"),
        danger: token("danger"),
        warning: token("warning"),
      },
    },
  },
  plugins: [],
}
