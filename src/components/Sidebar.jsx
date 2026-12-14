import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  Drawer,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import PeopleIcon from "@mui/icons-material/People";
import EventNoteIcon from "@mui/icons-material/EventNote";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";

export const DRAWER_WIDTH = 260;

export default function Sidebar({ mobileOpen, onClose }) {
  const { user } = useAuth();
  const { t, lang } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const fullAdminItems = [
    { text: t("dashboard"), path: "/", icon: <DashboardIcon /> },
    { text: t("clinics"), path: "/clinics", icon: <LocalHospitalIcon /> },
    { text: t("patients"), path: "/patients", icon: <PeopleIcon /> },
    {
      text: t("appointments"),
      path: "/appointments",
      icon: <EventNoteIcon />,
    },
    { text: t("accounts"), path: "/accounts", icon: <ManageAccountsIcon /> },
  ];

  // عناصر الإدارة الخاصة بالطبيب المدير (تقتصر على إدارة عياداته ومواعيدها ومرضاها)
  const clinicAdminItems = [
    { text: t("dashboard"), path: "/", icon: <DashboardIcon /> },
    { text: t("clinics"), path: "/clinics", icon: <LocalHospitalIcon /> },
    { text: t("patients"), path: "/patients", icon: <PeopleIcon /> },
    {
      text: t("appointments"),
      path: "/appointments",
      icon: <EventNoteIcon />,
    },
  ];

  const doctorItems = [
    {
      text: t("doctorPortal"),
      path: "/doctor",
      icon: <MedicalServicesIcon />,
    },
    {
      text: t("doctorProfileMenu"),
      path: "/doctor/profile",
      icon: <AccountCircleOutlinedIcon />,
    },
  ];

  const patientItems = [
    {
      text: t("patientPortal"),
      path: "/patient",
      icon: <CalendarMonthIcon />,
    },
    {
      text: t("patientProfileMenu"),
      path: "/patient/profile",
      icon: <AccountCircleOutlinedIcon />,
    },
  ];

  const isHybridDoctorAdmin = user?.role === "doctor" && Boolean(user?.isAdmin);

  const primaryItems =
    user?.role === "admin"
      ? fullAdminItems
      : user?.role === "doctor"
        ? doctorItems
        : user?.role === "patient"
          ? patientItems
          : [];

  const handleNavigate = (path) => {
    navigate(path);
    if (onClose) onClose();
  };

  const renderNavItem = (item) => {
    const isActive = location.pathname === item.path;
    return (
      <ListItemButton
        key={item.path}
        onClick={() => handleNavigate(item.path)}
        sx={{
          borderRadius: 2.5,
          mb: 0.8,
          bgcolor: isActive ? "primary.main" : "transparent",
          color: isActive ? "#fff" : "#94A3B8",
          "&:hover": {
            bgcolor: isActive ? "primary.dark" : "rgba(255,255,255,0.06)",
            color: "#fff",
          },
        }}
      >
        <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
          {item.icon}
        </ListItemIcon>
        <ListItemText
          primary={item.text}
          primaryTypographyProps={{
            fontWeight: isActive ? 600 : 500,
            fontSize: "0.95rem",
          }}
        />
      </ListItemButton>
    );
  };

  const drawerContent = (
    <Box
      sx={{
        width: DRAWER_WIDTH,
        minHeight: "100%",
        bgcolor: "#0F172A",
        color: "#F8FAFC",
        display: "flex",
        flexDirection: "column",
        p: 2,
      }}
    >
      <Box
        sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 1.5, py: 2 }}
      >
        <Box
          sx={{
            width: 38,
            height: 38,
            borderRadius: 2,
            bgcolor: "primary.main",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <LocalHospitalIcon sx={{ color: "#fff" }} />
        </Box>
        <Box>
          <Typography variant="h6" sx={{ lineHeight: 1.1, color: "#fff" }}>
            {t("appName")}
          </Typography>
          <Typography variant="caption" sx={{ color: "#94A3B8" }}>
            {t("appSubtitle")}
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", my: 1.5 }} />

      <Typography
        variant="caption"
        sx={{
          color: "#64748B",
          fontWeight: 700,
          px: 2,
          mb: 1,
          letterSpacing: 1,
        }}
      >
        {t("mainMenu")}
      </Typography>

      <List sx={{ flexGrow: 1 }}>
        {primaryItems.map(renderNavItem)}

        {isHybridDoctorAdmin && (
          <>
            <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", my: 1.5 }} />
            <Typography
              variant="caption"
              sx={{
                color: "#64748B",
                fontWeight: 700,
                px: 2,
                mb: 1,
                display: "block",
                letterSpacing: 1,
              }}
            >
              {lang === "ar" ? "إدارة عياداتي" : "CLINIC MANAGEMENT"}
            </Typography>
            {clinicAdminItems.map(renderNavItem)}
          </>
        )}
      </List>

      <Box
        sx={{
          p: 2,
          borderRadius: 2.5,
          bgcolor: "rgba(255,255,255,0.04)",
          textAlign: "center",
        }}
      >
        <Typography variant="caption" sx={{ color: "#64748B" }}>
          MediCenter v2.5 • 2026
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { md: DRAWER_WIDTH }, flexShrink: { md: 0 } }}
    >
      <Drawer
        variant="temporary"
        anchor="left"
        open={Boolean(mobileOpen)}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: DRAWER_WIDTH,
            border: "none",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      <Drawer
        variant="permanent"
        anchor="left"
        open
        sx={{
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: DRAWER_WIDTH,
            border: "none",
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
}
