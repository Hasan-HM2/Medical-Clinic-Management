import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { useLanguage } from "../context/LanguageContext";
import {
  Box,
  Typography,
  TextField,
  Button,
  Alert,
  Stack,
  Divider,
  InputAdornment,
  IconButton,
  Paper,
  Tabs,
  Tab,
  MenuItem,
  Chip,
  Autocomplete,
} from "@mui/material";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import TranslateIcon from "@mui/icons-material/Translate";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import DomainAddOutlinedIcon from "@mui/icons-material/DomainAddOutlined";

export default function Login() {
  const [tab, setTab] = useState(0); // 0 = Sign In, 1 = Sign Up
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [regData, setRegData] = useState({
    name: "",
    username: "",
    password: "",
    role: "patient",
    age: "",
    phone: "",
    gender: "Male",
    specialty: "",
  });

  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const { login, loginDirectly, loading } = useAuth();
  const { users, allSpecialties, addUserAccount } = useData();
  const { lang, t, toggleLanguage } = useLanguage();
  const navigate = useNavigate();

  const redirectByRole = (role) => {
    if (role === "admin") navigate("/");
    else if (role === "doctor") navigate("/doctor");
    else if (role === "patient") navigate("/patient");
  };

  const handleLoginSubmit = async (userVal, passVal) => {
    setError("");
    setSuccessMsg("");
    const res = await login(userVal, passVal);
    if (res.success) {
      redirectByRole(res.role);
    } else {
      setError(res.error);
    }
  };

  const onSignIn = (e) => {
    e.preventDefault();
    handleLoginSubmit(username, password);
  };

  const onSignUp = (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    const res = addUserAccount(regData);
    if (!res.success) {
      setError(
        lang === "ar" ? "اسم المستخدم موجود مسبقاً، اختر اسماً آخر" : res.error,
      );
      return;
    }

    setSuccessMsg(
      lang === "ar"
        ? "تم إنشاء الحساب بنجاح! جاري تحويلك..."
        : "Account created successfully! Redirecting...",
    );

    setTimeout(() => {
      loginDirectly(res.user);
      redirectByRole(res.user.role);
    }, 800);
  };

  const features = [
    {
      icon: <DomainAddOutlinedIcon sx={{ color: "#38BDF8" }} />,
      title:
        lang === "ar" ? "إدارة متعددة العيادات" : "Multi-Clinic Management",
      desc:
        lang === "ar"
          ? "تنظيم التخصصات والعيادات والأطباء المسؤولين بكل سهولة."
          : "Organize specialties, clinics, and assigned doctors effortlessly.",
    },
    {
      icon: <EventAvailableOutlinedIcon sx={{ color: "#2DD4BF" }} />,
      title: lang === "ar" ? "حجوزات ذكية ومترابطة" : "Smart Appointments",
      desc:
        lang === "ar"
          ? "ربط مباشر وفوري بين حجز المريض ولوحة الطبيب والآدمن."
          : "Seamless booking flow connecting patients directly with doctors.",
    },
    {
      icon: <VerifiedUserOutlinedIcon sx={{ color: "#818CF8" }} />,
      title: lang === "ar" ? "صلاحيات وحسابات متعددة" : "Role-Based Portals",
      desc:
        lang === "ar"
          ? "بوابات مخصصة للآدمن والأطباء والمرضى مع دعم العربية والإنكليزية."
          : "Dedicated workspaces for Admins, Doctors, and Patients.",
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
      {/* الجانب التعريفي */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          flex: 1,
          flexDirection: "column",
          justifyContent: "space-between",
          p: 6,
          color: "#FFFFFF",
          background:
            "linear-gradient(145deg, #0F172A 0%, #0C4A6E 55%, #0284C7 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{ display: "flex", alignItems: "center", gap: 1.5, zIndex: 1 }}
        >
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2.5,
              bgcolor: "rgba(255,255,255,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            <LocalHospitalIcon sx={{ color: "#fff", fontSize: 26 }} />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.1 }}>
              {t("appName")}
            </Typography>
            <Typography variant="caption" sx={{ color: "#BAE6FD" }}>
              {t("appSubtitle")}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ maxWidth: 460, zIndex: 1 }}>
          <Typography
            variant="h3"
            sx={{ fontWeight: 800, mb: 2, lineHeight: 1.2 }}
          >
            {lang === "ar" ? "رعاية طبية حديثة،" : "Modern Care,"}
            <br />
            <Box component="span" sx={{ color: "#38BDF8" }}>
              {lang === "ar" ? "بإدارة متكاملة." : "Simplified."}
            </Box>
          </Typography>
          <Typography variant="body1" sx={{ color: "#CBD5E1", mb: 5 }}>
            {lang === "ar"
              ? "منصة موحدة لإدارة العيادات، جداول الأطباء، وحجوزات المرضى في مكان واحد."
              : "A unified platform designed to streamline clinic operations, doctor schedules, and patient bookings."}
          </Typography>

          <Stack spacing={3}>
            {features.map((item, idx) => (
              <Box
                key={idx}
                sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}
              >
                <Box
                  sx={{
                    p: 1.2,
                    borderRadius: 2,
                    bgcolor: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    display: "flex",
                  }}
                >
                  {item.icon}
                </Box>
                <Box>
                  <Typography variant="subtitle1" fontWeight={600}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#94A3B8" }}>
                    {item.desc}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Stack>
        </Box>

        <Typography variant="caption" sx={{ color: "#94A3B8", zIndex: 1 }}>
          © 2026 MediCenter Systems
        </Typography>
      </Box>

      {/* جانب تسجيل الدخول وإنشاء الحساب */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          p: { xs: 2, sm: 5 },
          pt: { xs: 8, sm: 5 },
          position: "relative",
        }}
      >
        <Box sx={{ position: "absolute", top: 16, right: { xs: 16, sm: 24 } }}>
          <Button
            variant="outlined"
            size="small"
            startIcon={<TranslateIcon />}
            onClick={toggleLanguage}
          >
            {t("languageLabel")}
          </Button>
        </Box>

        <Box
          sx={{
            display: { xs: "flex", md: "none" },
            alignItems: "center",
            gap: 1.2,
            mb: 2.5,
          }}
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
            <LocalHospitalIcon sx={{ color: "#fff", fontSize: 22 }} />
          </Box>
          <Typography variant="h6" fontWeight={800}>
            {t("appName")}
          </Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{
            width: "100%",
            maxWidth: 460,
            p: { xs: 2.5, sm: 4 },
            borderRadius: 4,
            border: "1px solid #E2E8F0",
            boxShadow: "0 10px 30px rgba(15, 23, 42, 0.05)",
          }}
        >
          <Tabs
            value={tab}
            onChange={(_, val) => {
              setTab(val);
              setError("");
              setSuccessMsg("");
            }}
            variant="fullWidth"
            sx={{ mb: 3, borderBottom: "1px solid #E2E8F0" }}
          >
            <Tab label={t("signIn")} />
            <Tab label={t("signUp")} />
          </Tabs>

          {error && (
            <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          {successMsg && (
            <Alert severity="success" sx={{ mb: 2.5, borderRadius: 2 }}>
              {successMsg}
            </Alert>
          )}

          {tab === 0 ? (
            <form onSubmit={onSignIn}>
              <Stack spacing={2.5}>
                <TextField
                  label={t("username")}
                  placeholder="admin, dr_ahmad, patient1..."
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  fullWidth
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonOutlinedIcon sx={{ color: "text.secondary" }} />
                      </InputAdornment>
                    ),
                  }}
                />

                <TextField
                  label={t("password")}
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  fullWidth
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockOutlinedIcon sx={{ color: "text.secondary" }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword((prev) => !prev)}
                          edge="end"
                          size="small"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading}
                  fullWidth
                  sx={{ py: 1.3 }}
                >
                  {t("signIn")}
                </Button>
              </Stack>
            </form>
          ) : (
            <form onSubmit={onSignUp}>
              <Stack spacing={2}>
                <TextField
                  label={t("fullName")}
                  value={regData.name}
                  onChange={(e) =>
                    setRegData({ ...regData, name: e.target.value })
                  }
                  fullWidth
                  required
                />
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                    gap: 1.5,
                  }}
                >
                  <TextField
                    label={t("username")}
                    value={regData.username}
                    onChange={(e) =>
                      setRegData({ ...regData, username: e.target.value })
                    }
                    fullWidth
                    required
                  />
                  <TextField
                    label={t("password")}
                    type="password"
                    value={regData.password}
                    onChange={(e) =>
                      setRegData({ ...regData, password: e.target.value })
                    }
                    fullWidth
                    required
                  />
                </Box>

                <TextField
                  select
                  label={t("role")}
                  value={regData.role}
                  onChange={(e) =>
                    setRegData({ ...regData, role: e.target.value })
                  }
                  fullWidth
                >
                  <MenuItem value="patient">Patient (مريض)</MenuItem>
                  <MenuItem value="doctor">Doctor (طبيب)</MenuItem>
                  <MenuItem value="admin">Admin (آدمن)</MenuItem>
                </TextField>

                {regData.role === "doctor" && (
                  <Autocomplete
                    freeSolo
                    options={allSpecialties}
                    value={regData.specialty}
                    onChange={(_, newValue) =>
                      setRegData({ ...regData, specialty: newValue || "" })
                    }
                    onInputChange={(_, newInputValue) =>
                      setRegData({ ...regData, specialty: newInputValue })
                    }
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={t("specialty")}
                        placeholder={
                          lang === "ar"
                            ? "اختر تخصصاً أو اكتب تخصصاً جديداً..."
                            : "Select or type a custom specialty..."
                        }
                        fullWidth
                        required
                      />
                    )}
                  />
                )}

                {regData.role === "patient" && (
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr 1fr" },
                      gap: 1.5,
                    }}
                  >
                    <TextField
                      label={t("age")}
                      type="number"
                      value={regData.age}
                      onChange={(e) =>
                        setRegData({ ...regData, age: e.target.value })
                      }
                      fullWidth
                    />
                    <TextField
                      label={t("phone")}
                      value={regData.phone}
                      onChange={(e) =>
                        setRegData({ ...regData, phone: e.target.value })
                      }
                      fullWidth
                    />
                    <TextField
                      select
                      label={t("gender")}
                      value={regData.gender}
                      onChange={(e) =>
                        setRegData({ ...regData, gender: e.target.value })
                      }
                      fullWidth
                    >
                      <MenuItem value="Male">{t("male")}</MenuItem>
                      <MenuItem value="Female">{t("female")}</MenuItem>
                    </TextField>
                  </Box>
                )}

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  fullWidth
                  sx={{ py: 1.3 }}
                >
                  {t("signUp")}
                </Button>
              </Stack>
            </form>
          )}

          <Divider sx={{ my: 3 }}>
            <Typography
              variant="caption"
              color="text.secondary"
              fontWeight={600}
            >
              {lang === "ar"
                ? "دخول سريع بحسابات متنوعة"
                : "QUICK DEMO ACCOUNTS"}
            </Typography>
          </Divider>

          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 1,
              justifyContent: "center",
            }}
          >
            {users.slice(0, 6).map((acc) => (
              <Chip
                key={acc.id}
                label={`${acc.name} (${acc.role})`}
                onClick={() => handleLoginSubmit(acc.username, acc.password)}
                clickable
                color={
                  acc.role === "admin"
                    ? "primary"
                    : acc.role === "doctor"
                      ? "secondary"
                      : "success"
                }
                variant="outlined"
                sx={{ fontWeight: 600 }}
              />
            ))}
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}
