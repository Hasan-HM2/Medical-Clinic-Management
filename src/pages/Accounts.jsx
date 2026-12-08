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
} from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";

export default function Accounts() {
  const { users, allSpecialties, addUserAccount, deleteUserAccount } =
    useData();
  const { user: currentUser } = useAuth();
  const { t, lang } = useLanguage();
  const { confirmAction, showToast } = useConfirm();

  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    password: "123",
    role: "doctor",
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
        <Table sx={{ minWidth: 620 }}>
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
                <TableCell sx={{ whiteSpace: "nowrap" }}>
                  {acc.username}
                </TableCell>
                <TableCell sx={{ whiteSpace: "nowrap" }}>
                  <Chip
                    label={acc.role.toUpperCase()}
                    color={roleColor[acc.role] || "default"}
                    size="small"
                    sx={{ fontWeight: 700 }}
                  />
                </TableCell>
                <TableCell sx={{ whiteSpace: "nowrap" }}>
                  {acc.specialty || "—"}
                </TableCell>
                <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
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
                  setFormData({ ...formData, role: e.target.value })
                }
                fullWidth
              >
                <MenuItem value="admin">Admin (آدمن)</MenuItem>
                <MenuItem value="doctor">Doctor (طبيب)</MenuItem>
                <MenuItem value="patient">Patient (مريض)</MenuItem>
              </TextField>

              {formData.role === "doctor" && (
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
