import {
  Box,
  Container,
  Grid,
  Card,
  Typography,
  Rating,
  Avatar,
  Divider,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import SectionTitle from "./SectionTitle";
import { FEEDBACKS } from "../data";

const AVATAR_COLORS = [
  "hsl(200, 60%, 50%)",
  "hsl(280, 60%, 50%)",
  "hsl(160, 60%, 40%)",
];

export default function Feedback() {
  return (
    <Box id="feedback" sx={{ py: 12, background: "#fff" }}>
      <Container maxWidth="lg">
        <SectionTitle
          label="✦ Testimonials"
          title="What people say"
          sub="Feedback from colleagues and mentors across my career journey."
        />

        <Grid container spacing={4}>
          {FEEDBACKS.map((f, i) => (
            <Grid item xs={12} md={4} key={i}>
              <Card
                sx={{
                  p: 4,
                  borderRadius: 4,
                  height: "100%",
                  position: "relative",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 24px 60px rgba(0,0,0,0.1)",
                  },
                  transition: "all 0.3s",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <FormatQuoteIcon
                  sx={{
                    color: alpha("#E8521A", 0.15),
                    fontSize: 64,
                    position: "absolute",
                    top: 12,
                    right: 16,
                  }}
                />

                <Rating
                  value={f.rating}
                  readOnly
                  size="small"
                  sx={{
                    mb: 2,
                    "& .MuiRating-iconFilled": { color: "#E8521A" },
                  }}
                />

                <Typography
                  sx={{
                    color: "text.secondary",
                    lineHeight: 1.8,
                    mb: 3,
                    flex: 1,
                    fontStyle: "italic",
                  }}
                >
                  "{f.text}"
                </Typography>

                <Divider sx={{ mb: 2 }} />

                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Avatar
                    sx={{
                      width: 40,
                      height: 40,
                      background: AVATAR_COLORS[i],
                      fontWeight: 700,
                      fontSize: 16,
                    }}
                  >
                    {f.name[0]}
                  </Avatar>
                  <Box>
                    <Typography sx={{ fontWeight: 700, fontSize: 14, color: "#1A1A2E" }}>
                      {f.name}
                    </Typography>
                    <Typography sx={{ color: "text.secondary", fontSize: 12 }}>
                      {f.role}
                    </Typography>
                  </Box>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
