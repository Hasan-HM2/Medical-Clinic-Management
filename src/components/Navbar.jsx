import React from "react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  Avatar,
  Chip,
  IconButton,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import TranslateIcon from "@mui/icons-material/Translate";
import MenuIcon from "@mui/icons-material/Menu";

export default function Navbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const { t, toggleLanguage } = useLanguage();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const roleColor = {
    admin: "primary",
    doctor: "secondary",
    patient: "success",
  };

  return (
    <Box
      sx={{
        minHeight: 64,
        width: "100%",
        bgcolor: "#FFFFFF",
        borderBottom: "1px solid #E2E8F0",
        px: { xs: 1.5, sm: 3, md: 4 },
        py: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1,
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 0 }}>
        <IconButton
          color="inherit"
          onClick={onMenuClick}
          sx={{ display: { md: "none" }, flexShrink: 0, p: 0.8 }}
        >
          <MenuIcon />
        </IconButton>

        <Typography
          variant="h6"
          color="text.primary"
          noWrap
          sx={{ fontSize: { xs: "0.95rem", sm: "1.15rem" } }}
        >
          {t("welcomeBack")}, {user?.name}
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: { xs: 0.8, sm: 1.5 },
          flexShrink: 0,
        }}
      >
        <Button
          variant="outlined"
          size="small"
          startIcon={<TranslateIcon />}
          onClick={toggleLanguage}
          sx={{
            borderColor: "#CBD5E1",
            color: "text.primary",
            fontWeight: 600,
            minWidth: "auto",
            px: { xs: 1.2, sm: 1.5 },
          }}
        >
          {t("languageLabel")}
        </Button>

        <Chip
          label={user?.role?.toUpperCase()}
          color={roleColor[user?.role] || "default"}
          size="small"
          sx={{
            fontWeight: 700,
            borderRadius: 1.5,
            display: { xs: "none", sm: "inline-flex" },
          }}
        />

        <Avatar
          sx={{
            bgcolor: "primary.main",
            width: 34,
            height: 34,
            fontSize: 14,
            display: { xs: "none", sm: "flex" },
          }}
        >
          {user?.name?.charAt(0)}
        </Avatar>

        <Button
          variant="outlined"
          color="inherit"
          size="small"
          onClick={handleLogout}
          sx={{
            borderColor: "#CBD5E1",
            color: "#475569",
            minWidth: "auto",
            px: { xs: 1, sm: 1.5 },
            display: "flex",
            alignItems: "center",
            gap: { xs: 0, sm: 0.8 },
          }}
        >
          <LogoutIcon fontSize="small" />
          <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
            {t("logout")}
          </Box>
        </Button>
      </Box>
    </Box>
  );
}
