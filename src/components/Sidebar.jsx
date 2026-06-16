import { Link, useLocation } from "react-router-dom";

// MUI
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import DashboardIcon from "@mui/icons-material/Dashboard";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PeopleIcon from "@mui/icons-material/People";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

const navItems = [
  { label: "Dashboard", path: "/dashboard", icon: <DashboardIcon /> },
  { label: "Patients", path: "/patients", icon: <PeopleIcon /> },
  { label: "Appointments", path: "/appointments", icon: <CalendarMonthIcon /> },
];

const buttonSx = {
  borderRadius: "10px",
  mx: 0.5,
  transition: "all 0.2s ease",
  "&.Mui-selected": {
    backgroundColor: "rgba(255,255,255,0.18)",
    boxShadow: "inset 3px 0 0 #fff",
  },
  "&.Mui-selected:hover": {
    backgroundColor: "rgba(255,255,255,0.22)",
  },
  "&:hover": {
    backgroundColor: "rgba(255,255,255,0.1)",
  },
};

export default function Sidebar() {
  const location = useLocation();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        color: "white",
      }}
    >
      {/* Logo */}
      <Box
        sx={{
          height: "64px",
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          px: 2.5,
          borderBottom: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <LocalHospitalIcon sx={{ fontSize: 28, color: "#93c5fd" }} />
        <Box>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: "14px",
              lineHeight: 1.2,
              letterSpacing: "0.02em",
            }}
          >
            MediCenter
          </Typography>
          <Typography
            sx={{ fontSize: "10px", color: "rgba(255,255,255,0.55)" }}
          >
            Management System
          </Typography>
        </Box>
      </Box>

      {/* Nav label */}
      <Typography
        sx={{
          px: 3,
          pt: 2.5,
          pb: 0.5,
          fontSize: "10px",
          fontWeight: 600,
          letterSpacing: "0.1em",
          color: "rgba(255,255,255,0.4)",
          textTransform: "uppercase",
        }}
      >
        Main Menu
      </Typography>

      {/* Nav items */}
      <List component="nav" sx={{ px: 1, flexGrow: 1 }}>
        {navItems.map(({ label, path, icon }) => (
          <ListItem key={path} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              sx={buttonSx}
              selected={location.pathname === path}
              component={Link}
              to={path}
            >
              <ListItemIcon
                sx={{ minWidth: 38, color: "rgba(255,255,255,0.85)" }}
              >
                {icon}
              </ListItemIcon>
              <ListItemText
                primary={label}
                primaryTypographyProps={{
                  fontSize: "14px",
                  fontWeight: location.pathname === path ? 600 : 400,
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {/* Footer */}
      <Divider sx={{ borderColor: "rgba(255,255,255,0.1)" }} />
      <Box sx={{ p: 2, textAlign: "center" }}>
        <Typography sx={{ fontSize: "10px", color: "rgba(255,255,255,0.3)" }}>
          v1.0.0
        </Typography>
      </Box>
    </Box>
  );
}
