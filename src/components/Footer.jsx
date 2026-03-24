import { Box, Container, Typography } from "@mui/material";
import { NAV_LINKS } from "../data";

const scrollTo = (id) =>
  document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });

export default function Footer() {
  return (
    <Box sx={{ background: "#1A1A2E", py: 5 }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          {/* Logo */}
          <Typography
            sx={{
              color: "#fff",
              fontFamily: "'Playfair Display', serif",
              fontWeight: 800,
              fontSize: "1.2rem",
            }}
          >
            <Box component="span" sx={{ color: "#E8521A" }}>{"< "}</Box>
            Youssif Zyada
            <Box component="span" sx={{ color: "#E8521A" }}>{" />"}</Box>
          </Typography>

          {/* Copyright */}
          <Typography sx={{ color: "rgba(255,255,255,0.4)", fontSize: 14 }}>
            © {new Date().getFullYear()} · Built with React & MUI · From Numbers to Code 🚀
          </Typography>

          {/* Nav links */}
          <Box sx={{ display: "flex", gap: 3 }}>
            {NAV_LINKS.map((l) => (
              <Typography
                key={l}
                onClick={() => scrollTo(l)}
                sx={{
                  color: "rgba(255,255,255,0.5)",
                  fontSize: 13,
                  cursor: "pointer",
                  "&:hover": { color: "#E8521A" },
                  transition: "color 0.2s",
                }}
              >
                {l}
              </Typography>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
