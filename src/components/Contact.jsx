import { useState } from "react";
import {
  Box,
  Container,
  Grid,
  Card,
  Typography,
  TextField,
  Button,
  IconButton,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import SendIcon from "@mui/icons-material/Send";
import SectionTitle from "./SectionTitle";
import { CONTACT_INFO } from "../data";

const CONTACT_ICONS = {
  Email: <EmailIcon />,
  Phone: <PhoneIcon />,
  Location: <LocationOnIcon />,
};

const SOCIAL = [
  { icon: <LinkedInIcon />, color: "#0A66C2", href: "https://www.linkedin.com/in/youssifzyada" },
  { icon: <GitHubIcon />, color: "#1A1A2E", href: "https://github.com/YoussifZyada" },
];

const inputSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 3,
    background: "#FAF7F2",
    "& fieldset": { borderColor: "rgba(0,0,0,0.1)" },
    "&:hover fieldset": { borderColor: "#E8521A" },
    "&.Mui-focused fieldset": { borderColor: "#E8521A" },
  },
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (form.name && form.email && form.message) {
      setSent(true);
      setTimeout(() => setSent(false), 3000);
      setForm({ name: "", email: "", message: "" });
    }
  };

  return (
    <Box id="contact" sx={{ py: 12, background: "#FAF7F2" }}>
      <Container maxWidth="lg">
        <SectionTitle
          label="✦ Contact"
          title="Let's work together"
          sub="Whether it's a dev role, a freelance project, or just a chat — I'm all ears."
        />

        <Grid container spacing={6}>
          {/* Left: Info */}
          <Grid item xs={12} md={5}>
            <Typography variant="h5" sx={{ mb: 3, color: "#1A1A2E" }}>
              Get in touch
            </Typography>

            {CONTACT_INFO.map((c) => (
              <Box
                key={c.label}
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 3,
                    background: alpha(c.color, 0.1),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: c.color,
                  }}
                >
                  {CONTACT_ICONS[c.label]}
                </Box>
                <Box>
                  <Typography
                    sx={{
                      color: "text.secondary",
                      fontSize: 12,
                      textTransform: "uppercase",
                      letterSpacing: 1,
                    }}
                  >
                    {c.label}
                  </Typography>
                  <Typography sx={{ fontWeight: 600, color: "#1A1A2E" }}>
                    {c.value}
                  </Typography>
                </Box>
              </Box>
            ))}

            <Box sx={{ display: "flex", gap: 2, mt: 4 }}>
              {SOCIAL.map((s, i) => (
                <IconButton
                  key={i}
                  component="a"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    width: 48,
                    height: 48,
                    background: s.color,
                    color: "#fff",
                    borderRadius: 3,
                    "&:hover": {
                      background: s.color,
                      opacity: 0.85,
                      transform: "translateY(-3px)",
                    },
                    transition: "all 0.2s",
                  }}
                >
                  {s.icon}
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Right: Form */}
          <Grid item xs={12} md={7}>
            <Card sx={{ p: 4, borderRadius: 5 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Your Name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    sx={inputSx}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    sx={inputSx}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    rows={5}
                    label="Your Message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    sx={inputSx}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    fullWidth
                    variant="contained"
                    color="primary"
                    size="large"
                    endIcon={sent ? "✓" : <SendIcon />}
                    onClick={handleSubmit}
                    sx={{
                      py: 1.8,
                      background: sent ? "#2ECC71" : undefined,
                      "&:hover": { background: sent ? "#2ECC71" : undefined },
                    }}
                  >
                    {sent ? "Message Sent!" : "Send Message"}
                  </Button>
                </Grid>
              </Grid>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}