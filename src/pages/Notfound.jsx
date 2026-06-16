import React from "react";
import { Link } from "react-router-dom";

// MUI Components
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";

// MUI Icons
import GppBadIcon from "@mui/icons-material/GppBad";
import HomeIcon from "@mui/icons-material/Home";

export default function Notfound() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f0f4f8",
        textAlign: "center",
        padding: 3,
      }}
    >
      <Container maxWidth="md">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mb: 4,
          }}
        >
          <GppBadIcon
            sx={{
              fontSize: { xs: 80, md: 120 },
              color: "#dc2626",
              mb: 2,
              animation: "pulse 2s infinite ease-in-out",
              "@keyframes pulse": {
                "0%": { transform: "scale(1)" },
                "50%": { transform: "scale(1.05)" },
                "100%": { transform: "scale(1)" },
              },
            }}
          />

          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "5rem", md: "8rem" },
              fontWeight: 800,
              color: "#1e3a8a",
              lineHeight: 1,
              letterSpacing: "-0.05em",
            }}
          >
            404
          </Typography>
        </Box>

        {/* النصوص التوضيحية */}
        <Typography
          variant="h4"
          component="h2"
          sx={{
            fontWeight: 700,
            color: "#0f172a",
            mb: 2,
            fontSize: { xs: "1.5rem", md: "2.25rem" },
          }}
        >
          Oops! Page Not Found
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "#64748b",
            maxWidth: "500px",
            margin: "0 auto",
            mb: 5,
            fontSize: { xs: "0.95rem", md: "1.1rem" },
            lineHeight: 1.6,
          }}
        >
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable. Please check the URL or return
          to safety.
        </Typography>

        {/* زر العودة */}
        <Button
          component={Link}
          to="/"
          variant="contained"
          size="large"
          startIcon={<HomeIcon />}
          sx={{
            backgroundColor: "#2563eb",
            color: "#ffffff",
            padding: "12px 32px",
            fontSize: "1rem",
            fontWeight: 600,
            textTransform: "none",
            borderRadius: "8px",
            boxShadow: "0 4px 14px 0 rgba(37, 99, 235, 0.4)",
            transition: "all 0.2s ease-in-out",
            "&:hover": {
              backgroundColor: "#1d4ed8",
              boxShadow: "0 6px 20px 0 rgba(29, 78, 216, 0.5)",
              transform: "translateY(-2px)",
            },
            "&:active": {
              transform: "translateY(0)",
            },
          }}
        >
          Back to Dashboard
        </Button>
      </Container>
    </Box>
  );
}
