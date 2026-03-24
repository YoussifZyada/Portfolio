import { Box, Container, Card, Typography } from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import SectionTitle from "./SectionTitle";
import { EDUCATION } from "../data";

const ICONS = {
  code: <CodeIcon />,
  accounting: <AccountBalanceIcon />,
};

const COLORS = ["#E8521A", "#3498DB"];

export default function Education() {
  return (
    <Box id="education" sx={{ py: 12, background: "#fff" }}>
      <Container maxWidth="md">
        <SectionTitle
          label="✦ Education"
          title="Where it all began"
          sub="A diverse academic background that fuels both analytical and creative thinking."
        />

        <Box sx={{ position: "relative" }}>
          {/* Timeline vertical line */}
          <Box
            sx={{
              position: "absolute",
              left: { xs: 20, md: "50%" },
              top: 0,
              bottom: 0,
              width: 2,
              background: "linear-gradient(to bottom, #E8521A, #3498DB)",
              opacity: 0.3,
              transform: { md: "translateX(-50%)" },
            }}
          />

          {EDUCATION.map((e, i) => (
            <Box
              key={i}
              sx={{
                display: "flex",
                flexDirection: {
                  xs: "row",
                  md: i % 2 === 0 ? "row" : "row-reverse",
                },
                mb: 5,
                gap: 3,
                alignItems: "flex-start",
              }}
            >
              {/* Icon bubble */}
              <Box
                sx={{
                  flexShrink: 0,
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: COLORS[i],
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  zIndex: 1,
                  boxShadow: `0 4px 16px ${COLORS[i]}55`,
                  ml: { xs: 0, md: i % 2 === 0 ? "auto" : 0 },
                  mr: { xs: 0, md: i % 2 === 0 ? 0 : "auto" },
                }}
              >
                {ICONS[e.iconType]}
              </Box>

              {/* Card */}
              <Card
                sx={{
                  flex: 1,
                  maxWidth: { md: "calc(50% - 44px)" },
                  p: 3,
                  borderRadius: 4,
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 40px rgba(0,0,0,0.1)",
                  },
                  transition: "all 0.3s",
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: COLORS[i],
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: 1,
                  }}
                >
                  {e.year}
                </Typography>
                <Typography variant="h6" sx={{ mt: 0.5, mb: 0.5, color: "#1A1A2E" }}>
                  {e.degree}
                </Typography>
                <Typography
                  sx={{ color: COLORS[i], fontSize: 14, fontWeight: 600, mb: 1 }}
                >
                  {e.school}
                </Typography>
                <Typography sx={{ color: "text.secondary", fontSize: 14, lineHeight: 1.7 }}>
                  {e.desc}
                </Typography>
              </Card>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
