import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

// مكونات MUI
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";

// الأيقونات المستخدمة (بما فيها أيقونة الـ Sidebar)
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import AccountCircle from "@mui/icons-material/AccountCircle";
import LockIcon from "@mui/icons-material/Lock";

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  // الحالات المحلية للـ Form
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const result = await login(username, password);
    if (result.success) {
      navigate("/dashboard");
    } else {
      setError(result.error);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        width: "100vw",
        backgroundColor: "#f4f6f9", // خلفية هادئة ومريحة للعين
      }}
    >
      <Paper
        elevation={4}
        sx={{
          padding: { xs: 3, sm: 5 },
          width: "100%",
          maxWidth: 420,
          borderRadius: "16px", // حواف ناعمة واحترافية
          backgroundColor: "#ffffff",
          boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.05)",
        }}
      >
        {/* الهوية البصرية المتناسقة مع الـ Sidebar */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mb: 4,
            gap: 1,
          }}
        >
          {/* دائرة خلفية للأيقونة تبرز طابع المركز الطبي */}
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              backgroundColor: "rgba(44, 47, 255, 0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 1,
            }}
          >
            <LocalHospitalIcon sx={{ fontSize: 32, color: "#2c2fff" }} />
          </Box>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, letterSpacing: "0.02em", color: "#1e1e1e" }}
          >
            MediCenter
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Management System Sign In
          </Typography>
        </Box>

        {/* التنبيهات في حال وجود خطأ */}
        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: "8px" }}>
            {error}
          </Alert>
        )}

        {/* نموذج تسجيل الدخول */}
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 3 }}
        >
          {/* حقل اسم المستخدم مع أيقونة جانبية بدلاً من الـ Label التقليدي الجامد */}
          <TextField
            label="Username"
            variant="outlined"
            fullWidth
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <AccountCircle
                    sx={{ color: "text.secondary", fontSize: 20 }}
                  />
                </InputAdornment>
              ),
            }}
          />

          {/* حقل كلمة المرور مع ميزة الإظهار والإخفاء */}
          <TextField
            label="Password"
            type={showPassword ? "text" : "password"}
            variant="outlined"
            fullWidth
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon sx={{ color: "text.secondary", fontSize: 20 }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                    size="small"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {/* زر الإرسال المصمم ليتناسب مع ألوان الـ Sidebar النشطة */}
          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={loading}
            sx={{
              backgroundColor: "#2c2fff",
              padding: "12px 0",
              borderRadius: "10px",
              fontSize: "15px",
              fontWeight: 600,
              textTransform: "none",
              boxShadow: "0 4px 12px rgba(44, 47, 255, 0.2)",
              "&:hover": {
                backgroundColor: "#1e22cc",
                boxShadow: "0 6px 16px rgba(44, 47, 255, 0.3)",
              },
            }}
          >
            {loading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              "Sign In to Account"
            )}
          </Button>
        </Box>

        {/* معلومات الدخول التجريبي مرتبة بشكل لطيف بالأسفل */}
        <Box
          sx={{
            mt: 4,
            pt: 2,
            borderTop: "1px solid #eee",
            textAlign: "center",
          }}
        >
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            Demo Access — User: <strong>admin</strong> | Pass:{" "}
            <strong>admin123</strong>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}
