// As cores ficam em src/styles/global.css (variáveis --c-*), uma versão por tema.

// Lê as cores do tema ativo, para quem não entende variáveis CSS (ex.: chart.js).
// Use junto com useTheme(), para o componente renderizar de novo ao trocar o tema.
export function getColors() {
  const style = getComputedStyle(document.documentElement);
  const read = (name) =>
    `rgb(${style.getPropertyValue(`--c-${name}`).trim().split(/\s+/).join(", ")})`;

  return {
    surfaceRaised: read("surface-raised"),
    line: read("line"),
    ink: read("ink"),
    inkMuted: read("ink-muted"),
    inkSubtle: read("ink-subtle"),
    accent: read("accent"),
    highlight: read("highlight"),
    success: read("success"),
    danger: read("danger"),
  };
}

// "rgb(1, 2, 3)" → "rgba(1, 2, 3, alpha)"
export const withAlpha = (rgb, alpha) => rgb.replace("rgb(", "rgba(").replace(")", `, ${alpha})`);

const cssVar = (name) => `rgb(var(--c-${name}))`;

// Cores dos componentes do react-select (prop `theme`)
export const selectTheme = (theme) => ({
  ...theme,
  borderRadius: 10,
  colors: {
    ...theme.colors,
    primary: cssVar("accent"),
    primary75: cssVar("accent-hover"),
    primary50: "rgb(var(--c-accent) / 0.35)",
    primary25: cssVar("line"),
    danger: cssVar("danger"),
    dangerLight: "rgb(var(--c-danger) / 0.2)",
    neutral0: cssVar("surface-raised"),
    neutral5: cssVar("surface-raised"),
    neutral10: cssVar("line"),
    neutral20: cssVar("field-line"),
    neutral30: cssVar("ink-subtle"),
    neutral40: cssVar("ink-muted"),
    neutral50: cssVar("field-placeholder"),
    neutral60: cssVar("ink-muted"),
    neutral70: cssVar("ink"),
    neutral80: cssVar("field-text"),
    neutral90: cssVar("ink"),
  },
});
