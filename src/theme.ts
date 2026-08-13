import { createTheme, alpha } from "@mui/material/styles";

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

// Raw brand tokens — reused directly in components for one-off effects
// (gradients, glow blobs) that live outside the MUI theme system.
export const brand = {
  indigo: "#6366f1",
  pink: "#ec4899",
  yellow: "#facc15",
  background: "#020617",
  surface: "#0b1120",
  surface2: "#111a2e",
  ink: "#f4f4f5",
  muted: "#94a3b8",
  border: "rgba(244, 244, 245, 0.08)",
} as const;

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: brand.indigo,
      light: "#818cf8",
      dark: "#4f46e5",
      contrastText: "#ffffff",
    },
    secondary: {
      main: brand.pink,
      light: "#f472b6",
      dark: "#db2777",
      contrastText: "#ffffff",
    },
    tertiary: {
      main: brand.yellow,
      light: "#fde047",
      dark: "#eab308",
      contrastText: "#0a0b0d",
    },
    background: {
      default: brand.background,
      paper: brand.surface,
    },
    text: {
      primary: brand.ink,
      secondary: brand.muted,
    },
    divider: brand.border,
  },
  shape: {
    borderRadius: 16,
  },
  typography: {
    fontFamily: "var(--font-body)",
    h1: {
      fontFamily: "var(--font-heading)",
      fontWeight: 600,
      letterSpacing: "-0.02em",
      fontSize: "2.25rem",
      lineHeight: 1.15,
      "@media (min-width:600px)": { fontSize: "3.75rem" },
    },
    h2: {
      fontFamily: "var(--font-heading)",
      fontWeight: 600,
      letterSpacing: "-0.02em",
      fontSize: "1.875rem",
      lineHeight: 1.2,
      "@media (min-width:600px)": { fontSize: "2.25rem" },
    },
    h3: {
      fontFamily: "var(--font-heading)",
      fontWeight: 600,
      letterSpacing: "-0.01em",
      fontSize: "1.125rem",
      lineHeight: 1.4,
    },
    h4: { fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1rem" },
    h5: { fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: "0.9375rem" },
    h6: { fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: "0.875rem" },
    body1: { fontSize: "1rem", lineHeight: 1.6 },
    body2: { fontSize: "0.875rem", lineHeight: 1.6 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: brand.background,
          colorScheme: "dark",
        },
        "::selection": {
          backgroundColor: brand.indigo,
          color: "#ffffff",
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: "1.4rem",
          paddingBlock: "0.65rem",
          fontSize: "0.875rem",
          transition: "background-color 200ms ease, box-shadow 200ms ease, border-color 200ms ease",
        },
        outlined: {
          borderColor: brand.border,
          color: brand.ink,
          backgroundColor: brand.surface2,
          "&:hover": {
            borderColor: alpha(brand.ink, 0.25),
            backgroundColor: alpha("#ffffff", 0.06),
          },
        },
        text: {
          color: brand.ink,
          "&:hover": { backgroundColor: alpha("#ffffff", 0.06) },
        },
      },
      variants: [
        {
          props: { variant: "contained", color: "primary" },
          style: {
            boxShadow: `0 0 0 1px ${alpha(brand.indigo, 0.5)}`,
            "&:hover": {
              boxShadow: `0 0 0 1px ${alpha(brand.indigo, 0.7)}`,
              backgroundColor: "#5457e0",
            },
          },
        },
      ],
    },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundColor: alpha(brand.background, 0.72),
          backdropFilter: "blur(16px)",
          backgroundImage: "none",
          borderBottom: `1px solid ${brand.border}`,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none" },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: brand.surface,
          border: `1px solid ${brand.border}`,
          borderRadius: 16,
          boxShadow: "none",
          backgroundImage: "none",
          transition: "border-color 200ms ease",
          "&:hover": {
            borderColor: alpha(brand.ink, 0.2),
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          backgroundColor: brand.surface2,
          border: `1px solid ${brand.border}`,
          color: brand.muted,
          fontWeight: 500,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: brand.surface2,
          borderRadius: 12,
          "& fieldset": { borderColor: brand.border },
          "&:hover fieldset": { borderColor: alpha(brand.ink, 0.25) },
          "&.Mui-focused fieldset": { borderColor: brand.indigo, borderWidth: 1 },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: { color: brand.muted, "&.Mui-focused": { color: brand.indigo } },
      },
    },
    MuiListItemIcon: {
      styleOverrides: {
        root: { minWidth: 28, color: brand.indigo },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: brand.background,
          borderLeft: `1px solid ${brand.border}`,
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: { borderColor: brand.border },
      },
    },
  },
});

export default theme;
