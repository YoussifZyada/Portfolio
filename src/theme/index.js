import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#E8521A", contrastText: "#fff" },
    secondary: { main: "#1A1A2E" },
    background: { default: "#FAF7F2", paper: "#FFFFFF" },
    text: { primary: "#1A1A2E", secondary: "#6B6B8A" },
    success: { main: "#2ECC71" },
    info: { main: "#3498DB" },
  },
  typography: {
    fontFamily: "'DM Sans', sans-serif",
    h1: { fontFamily: "'Playfair Display', serif", fontWeight: 700 },
    h2: { fontFamily: "'Playfair Display', serif", fontWeight: 700 },
    h3: { fontFamily: "'Playfair Display', serif", fontWeight: 600 },
    h4: { fontFamily: "'Playfair Display', serif", fontWeight: 600 },
    h5: { fontFamily: "'DM Sans', sans-serif", fontWeight: 700 },
    h6: { fontFamily: "'DM Sans', sans-serif", fontWeight: 700 },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 700,
          borderRadius: 50,
          letterSpacing: 0.3,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0 2px 20px rgba(0,0,0,0.06)",
          border: "1px solid rgba(0,0,0,0.06)",
        },
      },
    },
  },
});

export default theme;
