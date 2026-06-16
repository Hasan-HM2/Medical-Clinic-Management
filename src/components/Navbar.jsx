import React from "react";
import { useAuth } from "../context/AuthContext";
import { useLocation } from "react-router-dom";

// مكونات MUI الأساسية
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Avatar from "@mui/material/Avatar";

// الأيقونات
import ExitToAppIcon from "@mui/icons-material/ExitToApp";

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  // دالة بسيطة لتحويل المسار (Path) إلى عنوان مقروء ومفهوم في الـ Navbar
  const getPageTitle = () => {
    switch (location.pathname) {
      case "/":
      case "/dashboard":
        return "Dashboard Overview";
      case "/patients":
        return "Patients Directory";
      case "/appointments":
        return "Appointments Schedule";
      default:
        return "Medical Center";
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
        px: 3, 
      }}
    >
      {/* القسم الأيسر: عنوان الصفحة الحالية ديناميكياً */}
      <Typography
        variant="h6"
        sx={{
          fontWeight: 600,
          fontSize: "16px",
          letterSpacing: "0.02em",
          color: "wheat", // الحفاظ على التناسق مع كود الـ MainLayout الخاص بك
        }}
      >
        {getPageTitle()}
      </Typography>

      {/* القسم الأيمن: بيانات المستخدم الحالي وزر تسجيل الخروج */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        
        {/* عرض اسم المستخدم المسجل مع صورة رمزية (Avatar) */}
        {user && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Avatar 
              sx={{ 
                width: 32, 
                height: 32, 
                bgcolor: "rgba(255, 255, 255, 0.2)", 
                fontSize: "14px",
                fontWeight: "bold",
                color: "#fff"
              }}
            >
              {user.username.charAt(0).toUpperCase()}
            </Avatar>
            <Typography 
              variant="body2" 
              sx={{ 
                color: "#fff", 
                fontWeight: 500,
                textTransform: "capitalize"
              }}
            >
              {user.username}
            </Typography>
          </Box>
        )}

        {/* زر تسجيل الخروج */}
        <Button
          onClick={logout}
          variant="outlined"
          size="small"
          startIcon={<ExitToAppIcon />}
          sx={{
            color: "#fff",
            borderColor: "rgba(255, 255, 255, 0.4)",
            textTransform: "none",
            borderRadius: "6px",
            fontSize: "12px",
            fontWeight: 600,
            padding: "4px 12px",
            "&:hover": {
              borderColor: "#fff",
              backgroundColor: "rgba(255, 255, 255, 0.1)",
            },
          }}
        >
          Logout
        </Button>
      </Box>
    </Box>
  );
}