import { Box, Container, Grid, Card, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import SectionTitle from "./SectionTitle";
import { SKILLS } from "../data";

export default function Skills() {
  return (
    <Box id="skills" sx={{ py: 12, background: "#1A1A2E" }}>
      <Container maxWidth="lg">
        <SectionTitle
          label="✦ Skills"
          title={
            <Box component="span" sx={{ color: "#fff" }}>
              What I bring
              <Box component="span" sx={{ color: "#E8521A" }}>
                {" "}to the table
              </Box>
            </Box>
          }
          sub={
            <Box component="span" sx={{ color: "rgba(255,255,255,0.5)" }}>
              A unique fusion of business acumen and modern dev skills.
            </Box>
          }
        />

        <Grid container spacing={4} justifyContent="center">
          {SKILLS.map((s) => (
            <Grid item xs={12} md={4} key={s.category}>
              <Card
                sx={{
                  p: 4,
                  borderRadius: 4,
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(10px)",
                  "&:hover": { background: "rgba(255,255,255,0.07)" },
                  transition: "background 0.3s",
                }}
              >
                {/* Category header */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      background: s.color,
                      boxShadow: `0 0 0 4px ${alpha(s.color, 0.2)}`,
                    }}
                  />
                  <Typography variant="h6" sx={{ color: "#fff" }}>
                    {s.category}
                  </Typography>
                </Box>

                {/* Skill bars */}
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                  {s.items.map((item) => (
                    <Box key={item.name}>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          mb: 0.5,
                        }}
                      >
                        <Typography sx={{ color: "rgba(255,255,255,0.8)", fontSize: 14 }}>
                          {item.name}
                        </Typography>
                        <Typography
                          sx={{ color: s.color, fontSize: 13, fontWeight: 700 }}
                        >
                          {item.level}%
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          height: 6,
                          borderRadius: 99,
                          background: "rgba(255,255,255,0.08)",
                          overflow: "hidden",
                        }}
                      >
                        <Box
                          sx={{
                            height: "100%",
                            width: `${item.level}%`,
                            borderRadius: 99,
                            background: `linear-gradient(90deg, ${s.color}, ${alpha(s.color, 0.6)})`,
                            transition: "width 1s ease",
                          }}
                        />
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}