import { Box, Container, Card, Typography, Chip } from "@mui/material";
import { alpha } from "@mui/material/styles";
import SectionTitle from "./SectionTitle";
import { EXPERIENCE } from "../data";

const ACCENT_COLORS = ["#E8521A", "#3498DB"];

export default function Experience() {
  return (
    <Box id="experience" sx={{ py: 12, background: "#FAF7F2" }}>
      <Container maxWidth="md">
        <SectionTitle
          label="✦ Experience"
          title="Work that shaped me"
          sub="Business roots that give my code real-world perspective."
        />

        <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {EXPERIENCE.map((e, i) => (
            <Card
              key={i}
              sx={{
                p: 4,
                borderRadius: 4,
                borderLeft: "4px solid",
                borderColor: ACCENT_COLORS[i] ?? "#E8521A",
                "&:hover": { transform: "translateX(6px)" },
                transition: "all 0.3s",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: 1,
                  mb: 2,
                }}
              >
                <Box>
                  <Typography variant="h6" sx={{ color: "#1A1A2E" }}>
                    {e.role}
                  </Typography>
                  <Typography
                    sx={{
                      color: ACCENT_COLORS[i] ?? "#E8521A",
                      fontWeight: 600,
                      fontSize: 14,
                    }}
                  >
                    {e.company}
                  </Typography>
                </Box>
                <Chip
                  label={e.period}
                  size="small"
                  sx={{
                    background: alpha(ACCENT_COLORS[i] ?? "#E8521A", 0.1),
                    color: ACCENT_COLORS[i] ?? "#E8521A",
                    fontWeight: 600,
                  }}
                />
              </Box>

              <Typography sx={{ color: "text.secondary", lineHeight: 1.8, mb: 2 }}>
                {e.desc}
              </Typography>

              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                {e.tags.map((t) => (
                  <Chip
                    key={t}
                    label={t}
                    size="small"
                    sx={{ background: "#1A1A2E", color: "#fff", fontSize: 11, fontWeight: 600 }}
                  />
                ))}
              </Box>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
