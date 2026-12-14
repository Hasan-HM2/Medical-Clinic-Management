import React, { useState } from "react";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { useConfirm } from "../context/ConfirmContext";
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Stack,
  Alert,
  Autocomplete,
  FormControlLabel,
  Switch,
} from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";

export default function Accounts() {
  const {
    users,
    allSpecialties,
    addUserAccount,
    toggleDoctorAdminRole,
    deleteUserAccount,
  } = useData();
  const { user: currentUser, updateCurrentUser } = useAuth();
  const { t, lang } = useLanguage();
  const { confirmAction, showToast } = useConfirm();

  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    password: "123",
    role: "doctor",
    isAdmin: false,
    specialty: "",
    age: 30,
    phone: "0900000000",
    gender: "Male",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    const res = addUserAccount(formData);
    if (!res.success) {
      setError(
        lang === "ar" ? "اسم المستخدم موجود مسبقاً، اختر اسماً آخر" : res.error,
      );
      return;
    }
    setFormData({
      name: "",
      username: "",
      password: "123",
      role: "doctor",
      isAdmin: false,
      specialty: "",
      age: 30,
      phone: "0900000000",
      gender: "Male",
    });
    setOpen(false);
    showToast(
      lang === "ar" ? "تم إنشاء الحساب بنجاح" : "Account created successfully",
      "success",
    );
  };

  const handleToggleAdmin = (acc) => {
    const nextAdminState = !acc.isAdmin;
    toggleDoctorAdminRole(acc.id);
    if (acc.username === currentUser?.username) {
      updateCurrentUser({ isAdmin: nextAdminState });
    }
    showToast(
      nextAdminState
        ? lang === "ar"
          ? "تم منح الطبيب صلاحية مدير النظام"
          : "Admin privileges granted to doctor"
        : lang === "ar"
          ? "تم سحب صلاحية مدير النظام من الطبيب"
          : "Admin privileges revoked from doctor",
      "success",
    );
  };

  const roleColor = {
    admin: "primary",
    doctor: "secondary",
    patient: "success",
  };

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "stretch", sm: "center" },
          gap: 2,
          mb: 4,
        }}
      >
        <Box>
          <Typography
            variant="h5"
            sx={{ fontSize: { xs: "1.25rem", sm: "1.5rem" } }}
          >
            {t("accounts")}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {t("accountsSub")}
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<PersonAddIcon />}
          onClick={() => setOpen(true)}
          sx={{ alignSelf: { xs: "flex-start", sm: "auto" } }}
        >
          {t("addNewAccount")}
        </Button>
      </Box>

      <TableContainer component={Paper} sx={{ overflowX: "auto" }}>
        <Table sx={{ minWidth: 680 }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {t("fullName")}
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {t("username")}
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>{t("role")}</TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {t("specialty")}
              </TableCell>
              <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                {t("actions")}
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((acc) => (
              <TableRow key={acc.id} hover>
                <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap" }}>
                  {acc.name}
                </TableCell>
                <TableCell sx={{ whiteSpace: "nowrap" }} dir="ltr">
                  {acc.username}
                </TableCell>
                <TableCell sx={{ whiteSpace: "nowrap" }}>
                  <Stack direction="row" spacing={0.8} alignItems="center">
                    <Chip
                      label={acc.role.toUpperCase()}
                      color={roleColor[acc.role] || "default"}
                      size="small"
                      sx={{ fontWeight: 700 }}
                    />
                    {acc.role === "doctor" && acc.isAdmin && (
                      <Chip
                        label={lang === "ar" ? "+ آدمن" : "+ ADMIN"}
                        color="primary"
                        variant="outlined"
                        size="small"
                        sx={{ fontWeight: 700 }}
                      />
                    )}
                  </Stack>
                </TableCell>
                <TableCell sx={{ whiteSpace: "nowrap" }}>
                  {acc.specialty || "—"}
                </TableCell>
                <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                  <Stack
                    direction="row"
                    spacing={1}
                    justifyContent="flex-end"
                    alignItems="center"
                  >
                    {acc.role === "doctor" && (
                      <Button
                        size="small"
                        variant={acc.isAdmin ? "contained" : "outlined"}
                        color="primary"
                        startIcon={<AdminPanelSettingsOutlinedIcon />}
                        onClick={() => handleToggleAdmin(acc)}
                      >
                        {acc.isAdmin
                          ? lang === "ar"
                            ? "إلغاء الآدمن"
                            : "Remove Admin"
                          : lang === "ar"
                            ? "ترقية لآدمن"
                            : "Make Admin"}
                      </Button>
                    )}

                    <Button
                      size="small"
                      variant="outlined"
                      color="error"
                      startIcon={<DeleteOutlineIcon />}
                      disabled={acc.username === currentUser?.username}
                      onClick={() =>
                        confirmAction({
                          type: "delete",
                          onConfirm: () => deleteUserAccount(acc.id),
                        })
                      }
                    >
                      {t("delete")}
                    </Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>{t("addNewAccount")}</DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <Stack spacing={2.5} sx={{ mt: 1 }}>
              {error && <Alert severity="error">{error}</Alert>}

              <TextField
                label={t("fullName")}
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                fullWidth
                required
              />

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                  gap: 2,
                }}
              >
                <TextField
                  label={t("username")}
                  value={formData.username}
                  onChange={(e) =>
                    setFormData({ ...formData, username: e.target.value })
                  }
                  fullWidth
                  required
                />
                <TextField
                  label={t("password")}
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  fullWidth
                  required
                />
              </Box>

              <TextField
                select
                label={t("role")}
                value={formData.role}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    role: e.target.value,
                    isAdmin:
                      e.target.value === "doctor" ? formData.isAdmin : false,
                  })
                }
                fullWidth
              >
                <MenuItem value="admin">Admin (آدمن)</MenuItem>
                <MenuItem value="doctor">Doctor (طبيب)</MenuItem>
                <MenuItem value="patient">Patient (مريض)</MenuItem>
              </TextField>

              {formData.role === "doctor" && (
                <>
                  <Autocomplete
                    freeSolo
                    options={allSpecialties}
                    value={formData.specialty}
                    onChange={(_, newValue) =>
                      setFormData({ ...formData, specialty: newValue || "" })
                    }
                    onInputChange={(_, newInputValue) =>
                      setFormData({ ...formData, specialty: newInputValue })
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

                  <FormControlLabel
                    control={
                      <Switch
                        checked={formData.isAdmin}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            isAdmin: e.target.checked,
                          })
                        }
                        color="primary"
                      />
                    }
                    label={
                      lang === "ar"
                        ? "منح صلاحية مدير نظام أيضاً (طبيب + آدمن)"
                        : "Grant System Admin privileges too (Doctor + Admin)"
                    }
                  />
                </>
              )}
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button onClick={() => setOpen(false)} color="inherit">
              {t("cancel")}
            </Button>
            <Button type="submit" variant="contained">
              {t("save")}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}
