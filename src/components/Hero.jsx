import {
  Box,
  Container,
  Grid,
  Typography,
  Chip,
  Button,
  Card,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { alpha } from "@mui/material/styles";
import { STATS } from "../data";
import image from "../assets/profile.jpeg";

const scrollTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function Hero() {
  return (
    <Box
      id="about"
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #FAF7F2 0%, #FFF0E8 100%)",
        display: "flex",
        alignItems: "center",
        pt: 10,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative blobs */}
      <Box
        sx={{
          position: "absolute",
          top: -80,
          right: -80,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(232,82,26,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: -60,
          left: -60,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(52,152,219,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="center">
          {/* Left: Text */}
          <Grid item xs={12} md={6}>
            <Chip
              label="✦ Available for Work"
              sx={{
                mb: 3,
                background: alpha("#E8521A", 0.12),
                color: "#E8521A",
                fontWeight: 700,
                fontSize: 13,
              }}
            />
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: "2.8rem", md: "4rem" },
                lineHeight: 1.1,
                mb: 2,
                color: "#1A1A2E",
              }}
            >
              From Numbers
              <br />
              <Box component="span" sx={{ color: "primary.main" }}>
                to Code.
              </Box>
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "text.secondary",
                fontSize: "1.1rem",
                lineHeight: 1.8,
                mb: 4,
                maxWidth: 480,
              }}
            >
              Accounting &amp; logistics professional turning full-stack
              developer. I bring analytical precision to every line of code —
              currently mastering the MERN stack.
            </Typography>
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Button
                variant="contained"
                color="primary"
                size="large"
                endIcon={<ArrowForwardIcon />}
                onClick={() => scrollTo("contact")}
                sx={{ px: 4, py: 1.5 }}
              >
                Let's Connect
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => scrollTo("experience")}
                sx={{
                  px: 4,
                  py: 1.5,
                  borderColor: "#1A1A2E",
                  color: "#1A1A2E",
                  "&:hover": {
                    borderColor: "primary.main",
                    color: "primary.main",
                    background: "transparent",
                  },
                }}
              >
                View Work
              </Button>
            </Box>
          </Grid>

          {/* Right: Photo Card */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{ display: "flex", justifyContent: "center" }}
          >
            <Box sx={{ position: "relative" }}>
              {/* Rotating dashed ring */}
              <Box
                sx={{
                  position: "absolute",
                  inset: -20,
                  borderRadius: "50%",
                  border: "2px dashed rgba(232,82,26,0.3)",
                  animation: "spin 20s linear infinite",
                  "@keyframes spin": {
                    from: { transform: "rotate(0deg)" },
                    to: { transform: "rotate(360deg)" },
                  },
                }}
              />

              {/* Photo card */}
              <Card
                sx={{
                  width: 300,
                  height: 380,
                  borderRadius: 6,
                  overflow: "hidden",
                  position: "relative",
                  background: "linear-gradient(145deg, #1A1A2E, #2D2D4E)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  p: 3,
                  boxShadow: "0 30px 80px rgba(26,26,46,0.25)",
                }}
              >
                {/* Profile image */}
                <Box
                  component="img"
                  src={image}
                  alt="Youssif Zyada"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center top",
                  }}
                />

                {/* Name tag */}
                <Box
                  sx={{
                    position: "relative",
                    zIndex: 1,
                    background: "rgba(255,255,255,0.08)",
                    backdropFilter: "blur(10px)",
                    borderRadius: 3,
                    p: 2,
                    width: "100%",
                    textAlign: "center",
                  }}
                >
                  <Typography
                    sx={{
                      color: "#fff",
                      fontWeight: 700,
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "1.2rem",
                    }}
                  >
                    Youssif Zyada
                  </Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: 13 }}>
                    MERN Stack Developer
                  </Typography>
                </Box>
              </Card>

              {/* Floating badges */}
              <Card
                sx={{
                  position: "absolute",
                  top: 20,
                  right: -50,
                  px: 2,
                  py: 1,
                  borderRadius: 3,
                  background: "#fff",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#2ECC71",
                    boxShadow: "0 0 0 3px rgba(46,204,113,0.2)",
                  }}
                />
                <Typography sx={{ fontSize: 12, fontWeight: 700, color: "#1A1A2E" }}>
                  Open to Work
                </Typography>
              </Card>

              <Card
                sx={{
                  position: "absolute",
                  bottom: 60,
                  left: -60,
                  px: 2,
                  py: 1.5,
                  borderRadius: 3,
                  background: "#E8521A",
                  boxShadow: "0 8px 24px rgba(232,82,26,0.3)",
                }}
              >
                <Typography sx={{ fontSize: 11, fontWeight: 700, color: "#fff", lineHeight: 1 }}>
                  3+ Years
                </Typography>
                <Typography sx={{ fontSize: 11, color: "rgba(255,255,255,0.8)" }}>
                  Business Exp.
                </Typography>
              </Card>
            </Box>
          </Grid>
        </Grid>

        {/* Stats bar */}
        <Grid container spacing={3} sx={{ mt: 8, pb: 6 }}>
          {STATS.map((s) => (
            <Grid item xs={6} md={3} key={s.label}>
              <Box
                sx={{
                  textAlign: "center",
                  p: 2,
                  borderRadius: 3,
                  background: "rgba(255,255,255,0.6)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(0,0,0,0.06)",
                }}
              >
                <Typography variant="h3" sx={{ color: "primary.main", fontSize: "2.2rem" }}>
                  {s.value}
                </Typography>
                <Typography sx={{ color: "text.secondary", fontSize: 13, mt: 0.5 }}>
                  {s.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}