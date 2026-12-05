import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    tertiary: Palette["primary"];
  }
  interface PaletteOptions {
    tertiary?: PaletteOptions["primary"];
  }
}

declare module "@mui/material/Chip" {
  interface ChipPropsColorOverrides {
    tertiary: true;
  }
}

declare module "@mui/material/Button" {
  interface ButtonPropsColorOverrides {
    tertiary: true;
  }
}

// Raw brand tokens, mirrored from globals.css, for one-off styles in components.
export const brand = {
  paper: "#f3ede2",
  surface: "#ffffff",
  surface2: "#e9e1d1",
  ink: "#0b0b0b",
  text2: "#2b2a27",
  muted: "#57534b",
  orange: "#ff5b1f",
  orangeInk: "#b33a00",
  lime: "#c6f432",
  cobalt: "#2e3bf5",
} as const;

// Fill colours that cycle across icon tiles and cards, each with its text colour.
export const fills = [
  { bg: brand.orange, fg: brand.ink },
  { bg: brand.lime, fg: brand.ink },
  { bg: brand.cobalt, fg: "#ffffff" },
] as const;

const border = `3px solid ${brand.ink}`;
const shadow = (n: number) => `${n}px ${n}px 0 0 ${brand.ink}`;
const ease = "cubic-bezier(.22,1,.36,1)";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: brand.orange, dark: "#e84a10", contrastText: brand.ink },
    secondary: { main: brand.cobalt, dark: "#1f2bd6", contrastText: "#ffffff" },
    tertiary: { main: brand.lime, dark: "#b2dc22", contrastText: brand.ink },
    background: { default: brand.paper, paper: brand.surface },
    text: { primary: brand.ink, secondary: brand.text2 },
    divider: brand.ink,
  },
  shape: { borderRadius: 0 },
  typography: {
    fontFamily: "var(--font-body)",
    h1: {
      fontFamily: "var(--font-heading)",
      fontWeight: 900,
      textTransform: "uppercase",
      letterSpacing: "-0.03em",
      fontSize: "2.5rem",
      lineHeight: 0.98,
      "@media (min-width:600px)": { fontSize: "4.5rem" },
      "@media (min-width:1200px)": { fontSize: "5.75rem" },
    },
    h2: {
      fontFamily: "var(--font-heading)",
      fontWeight: 900,
      textTransform: "uppercase",
      letterSpacing: "-0.02em",
      fontSize: "2rem",
      lineHeight: 1.02,
      "@media (min-width:600px)": { fontSize: "3rem" },
    },
    h3: {
      fontFamily: "var(--font-heading)",
      fontWeight: 800,
      letterSpacing: "-0.01em",
      fontSize: "1.25rem",
      lineHeight: 1.2,
    },
    h4: {
      fontFamily: "var(--font-mono-face)",
      fontWeight: 700,
      fontSize: "0.8125rem",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
    },
    h5: { fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "1rem" },
    h6: { fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "0.875rem" },
    body1: { fontSize: "1.0625rem", lineHeight: 1.6 },
    body2: { fontSize: "0.9375rem", lineHeight: 1.6 },
    button: {
      fontFamily: "var(--font-mono-face)",
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      fontWeight: 700,
    },
    caption: { fontFamily: "var(--font-mono-face)", fontSize: "0.75rem" },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: brand.paper, colorScheme: "light" },
        "::selection": { backgroundColor: brand.lime, color: brand.ink },
      },
    },
    MuiButtonBase: {
      defaultProps: { disableRipple: true },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          border,
          borderRadius: 0,
          boxShadow: shadow(4),
          paddingInline: "1.35rem",
          paddingBlock: "0.7rem",
          fontSize: "0.8125rem",
          gap: "0.5rem",
          color: brand.ink,
          transition: `transform 120ms ${ease}, box-shadow 120ms ${ease}, background-color 120ms ${ease}`,
          "&:hover": { transform: "translate(-2px,-2px)", boxShadow: shadow(6) },
          "&:active": { transform: "translate(4px,4px)", boxShadow: shadow(0) },
          "&.Mui-focusVisible": { outline: `3px solid ${brand.cobalt}`, outlineOffset: 3 },
        },
        contained: {
          "&:hover": { boxShadow: shadow(6) },
          "&:active": { boxShadow: shadow(0) },
        },
        outlined: {
          border,
          backgroundColor: brand.surface,
          "&:hover": { border, backgroundColor: brand.lime },
        },
        text: {
          backgroundColor: "transparent",
          "&:hover": { backgroundColor: brand.lime },
        },
      },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: "transparent" },
      styleOverrides: {
        root: {
          backgroundColor: brand.paper,
          backgroundImage: "none",
          borderBottom: border,
          color: brand.ink,
        },
      },
    },
    MuiPaper: {
      styleOverrides: { root: { backgroundImage: "none" } },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: brand.surface,
          border,
          borderRadius: 0,
          boxShadow: shadow(6),
          backgroundImage: "none",
          overflow: "visible",
          transition: `transform 120ms ${ease}, box-shadow 120ms ${ease}`,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          backgroundColor: brand.surface,
          border: `2px solid ${brand.ink}`,
          borderRadius: 0,
          color: brand.ink,
          fontFamily: "var(--font-mono-face)",
          fontWeight: 600,
          fontSize: "0.75rem",
        },
        sizeSmall: { fontSize: "0.6875rem", height: 26 },
        colorPrimary: { backgroundColor: brand.orange, color: brand.ink },
        icon: { color: brand.ink },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: brand.surface,
          borderRadius: 0,
          boxShadow: shadow(3),
          transition: `box-shadow 120ms ${ease}, transform 120ms ${ease}`,
          "& .MuiOutlinedInput-notchedOutline": { border, top: 0 },
          "& .MuiOutlinedInput-notchedOutline legend": { display: "none" },
          "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: brand.ink },
          "&.Mui-focused": { boxShadow: shadow(5), transform: "translate(-2px,-2px)" },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: brand.cobalt, borderWidth: 3 },
        },
        input: {
          "&::placeholder": { color: brand.muted, opacity: 1 },
          "&:focus-visible": { outline: "none" },
        },
      },
    },
    MuiListItemIcon: {
      styleOverrides: { root: { minWidth: 28, color: brand.ink } },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: { backgroundColor: brand.paper, borderLeft: border, borderRadius: 0 },
      },
    },
    MuiDivider: {
      styleOverrides: { root: { borderColor: brand.ink, borderBottomWidth: 3 } },
    },
    MuiIconButton: {
      styleOverrides: { root: { borderRadius: 0 } },
    },
  },
});

export default theme;
