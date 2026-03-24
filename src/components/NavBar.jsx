import { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Fade,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { NAV_LINKS } from "../data";

const scrollTo = (id) => {
  document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
};

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (link) => {
    scrollTo(link);
    setOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: scrolled ? "rgba(250,247,242,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(0,0,0,0.08)" : "none",
          transition: "all 0.3s ease",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between", py: 1 }}>
          <Typography
            variant="h6"
            sx={{
              color: "#1A1A2E",
              fontFamily: "'Playfair Display', serif",
              fontWeight: 800,
              letterSpacing: -0.5,
            }}
          >
            <Box component="span" sx={{ color: "primary.main" }}>{"< "}</Box>
            Youssif Zyada.
            <Box component="span" sx={{ color: "primary.main" }}>{" />"}</Box>
          </Typography>

          {/* Desktop nav */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 0.5 }}>
            {NAV_LINKS.map((l) => (
              <Button
                key={l}
                onClick={() => handleNav(l)}
                sx={{
                  color: "#1A1A2E",
                  "&:hover": { color: "primary.main", background: "transparent" },
                  fontWeight: 500,
                }}
              >
                {l}
              </Button>
            ))}
            <Button
              variant="contained"
              color="primary"
              onClick={() => handleNav("Contact")}
              sx={{ ml: 1, px: 3 }}
            >
              Hire Me
            </Button>
          </Box>

          {/* Mobile toggle */}
          <IconButton
            sx={{ display: { md: "none" }, color: "#1A1A2E" }}
            onClick={() => setOpen(!open)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile fullscreen menu */}
      <Fade in={open}>
        <Box
          sx={{
            position: "fixed",
            inset: 0,
            zIndex: 1200,
            background: "#FAF7F2",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 3,
          }}
        >
          <IconButton
            sx={{ position: "absolute", top: 16, right: 16, color: "#1A1A2E" }}
            onClick={() => setOpen(false)}
          >
            <CloseIcon />
          </IconButton>
          {NAV_LINKS.map((l) => (
            <Typography
              key={l}
              variant="h4"
              onClick={() => handleNav(l)}
              sx={{
                cursor: "pointer",
                fontFamily: "'Playfair Display', serif",
                "&:hover": { color: "primary.main" },
                transition: "color 0.2s",
              }}
            >
              {l}
            </Typography>
          ))}
        </Box>
      </Fade>
    </>
  );
}
