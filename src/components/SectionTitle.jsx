import { Box, Chip, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";

export default function SectionTitle({ label, title, sub }) {
  return (
    <Box sx={{ textAlign: "center", mb: 7 }}>
      <Chip
        label={label}
        sx={{
          mb: 2,
          background: alpha("#E8521A", 0.1),
          color: "#E8521A",
          fontWeight: 700,
          fontSize: 12,
        }}
      />
      <Typography
        variant="h2"
        sx={{ fontSize: { xs: "2rem", md: "2.8rem" }, color: "#1A1A2E", mb: 1.5 }}
      >
        {title}
      </Typography>
      {sub && (
        <Typography
          sx={{ color: "text.secondary", maxWidth: 500, mx: "auto", lineHeight: 1.7 }}
        >
          {sub}
        </Typography>
      )}
    </Box>
  );
}
