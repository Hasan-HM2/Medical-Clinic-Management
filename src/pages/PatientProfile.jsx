import React, { useState, useMemo, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { useLanguage } from "../context/LanguageContext";
import { useConfirm } from "../context/ConfirmContext";
import {
  Box,
  Typography,
  Paper,
  TextField,
  MenuItem,
  Button,
  Stack,
  Chip,
  Divider,
  Avatar,
} from "@mui/material";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import HomeWorkOutlinedIcon from "@mui/icons-material/HomeWorkOutlined";
import ContactPhoneOutlinedIcon from "@mui/icons-material/ContactPhoneOutlined";
import MonitorHeartOutlinedIcon from "@mui/icons-material/MonitorHeartOutlined";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import MedicationIcon from "@mui/icons-material/Medication";

const BLOOD_TYPES = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-", "—"];

export default function PatientProfile() {
  const { user, updateCurrentUser } = useAuth();
  const { patients, medicalRecords, updatePatientProfile } = useData();
  const { t } = useLanguage();
  const { showToast } = useConfirm();

  const patientRecord = useMemo(() => {
    return (
      patients.find((p) => p.username === user?.username) || {
        name: user?.name || "",
        username: user?.username || "",
        age: 25,
        phone: "",
        gender: "Male",
        city: "",
        address: "",
        emergencyContactName: "",
        emergencyContactPhone: "",
        bloodType: "—",
        allergies: "None",
        chronicConditions: "None",
      }
    );
  }, [patients, user]);

  const myRecords = useMemo(() => {
    return medicalRecords.filter((r) => r.patientUsername === user?.username);
  }, [medicalRecords, user]);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    gender: "Male",
    city: "",
    address: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
    bloodType: "—",
    allergies: "",
    chronicConditions: "",
  });

  useEffect(() => {
    setFormData({
      name: patientRecord.name || user?.name || "",
      age: patientRecord.age || "",
      phone: patientRecord.phone || "",
      gender: patientRecord.gender || "Male",
      city: patientRecord.city || "",
      address: patientRecord.address || "",
      emergencyContactName: patientRecord.emergencyContactName || "",
      emergencyContactPhone: patientRecord.emergencyContactPhone || "",
      bloodType: patientRecord.bloodType || "—",
      allergies: patientRecord.allergies || "None",
      chronicConditions: patientRecord.chronicConditions || "None",
    });
  }, [patientRecord, user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    const payload = {
      name: formData.name.trim(),
      age: Number(formData.age) || 25,
      phone: formData.phone.trim(),
      gender: formData.gender,
      city: formData.city.trim(),
      address: formData.address.trim(),
      emergencyContactName: formData.emergencyContactName.trim(),
      emergencyContactPhone: formData.emergencyContactPhone.trim(),
      bloodType: formData.bloodType,
      allergies: formData.allergies.trim() || "None",
      chronicConditions: formData.chronicConditions.trim() || "None",
    };

    updatePatientProfile(user.username, payload);
    updateCurrentUser({ name: payload.name, phone: payload.phone });
    showToast(t("patientProfileSaved"), "success");
  };

  return (
    <Box>
      <Typography
        variant="h5"
        gutterBottom
        sx={{ fontSize: { xs: "1.25rem", sm: "1.5rem" } }}
      >
        {t("patientProfileTitle")}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5 }}>
        {t("patientProfileSub")}
      </Typography>

      <Paper sx={{ p: { xs: 2.2, sm: 3.5 }, mb: 4 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 2,
            mb: 3,
          }}
        >
          <Avatar
            sx={{
              width: 56,
              height: 56,
              bgcolor: "primary.main",
              fontSize: "1.35rem",
              fontWeight: 700,
            }}
          >
            {(formData.name || "P").charAt(0).toUpperCase()}
          </Avatar>
          <Box>
            <Typography variant="h6">{formData.name || user?.name}</Typography>
            <Typography variant="caption" color="text.secondary" dir="ltr">
              @{user?.username}
            </Typography>
          </Box>
        </Box>

        <form onSubmit={handleSubmit}>
          <Stack spacing={3}>
            {/* البيانات الشخصية */}
            <Box>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                sx={{ mb: 2 }}
              >
                <PersonOutlineIcon color="primary" fontSize="small" />
                <Typography variant="subtitle1" fontWeight={700}>
                  {t("personalAndAddressInfo")}
                </Typography>
              </Stack>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "1fr 1fr",
                    md: "2fr 1fr 1fr 1.5fr",
                  },
                  gap: 2.5,
                }}
              >
                <TextField
                  label={t("fullName")}
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  fullWidth
                  required
                />

                <TextField
                  label={t("age")}
                  type="number"
                  inputProps={{ min: 1, max: 120 }}
                  value={formData.age}
                  onChange={(e) =>
                    setFormData({ ...formData, age: e.target.value })
                  }
                  fullWidth
                  required
                />

                <TextField
                  select
                  label={t("gender")}
                  value={formData.gender}
                  onChange={(e) =>
                    setFormData({ ...formData, gender: e.target.value })
                  }
                  SelectProps={{ MenuProps: { disableScrollLock: true } }}
                  fullWidth
                >
                  <MenuItem value="Male">{t("male")}</MenuItem>
                  <MenuItem value="Female">{t("female")}</MenuItem>
                </TextField>

                <TextField
                  label={t("phone")}
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  inputProps={{ dir: "ltr" }}
                  fullWidth
                  required
                />
              </Box>
            </Box>

            {/* عنوان السكن */}
            <Box>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                sx={{ mb: 2 }}
              >
                <HomeWorkOutlinedIcon color="secondary" fontSize="small" />
                <Typography variant="subtitle1" fontWeight={700}>
                  {t("address")}
                </Typography>
              </Stack>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "1fr 2fr" },
                  gap: 2.5,
                }}
              >
                <TextField
                  label={t("city")}
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                  fullWidth
                />

                <TextField
                  label={t("address")}
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  fullWidth
                />
              </Box>
            </Box>

            <Divider />

            {/* جهة الاتصال للطوارئ */}
            <Box>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                sx={{ mb: 2 }}
              >
                <ContactPhoneOutlinedIcon color="error" fontSize="small" />
                <Typography variant="subtitle1" fontWeight={700}>
                  {t("emergencyContactSection")}
                </Typography>
              </Stack>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                  gap: 2.5,
                }}
              >
                <TextField
                  label={t("emergencyContactName")}
                  value={formData.emergencyContactName}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      emergencyContactName: e.target.value,
                    })
                  }
                  fullWidth
                />

                <TextField
                  label={t("emergencyContactPhone")}
                  value={formData.emergencyContactPhone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      emergencyContactPhone: e.target.value,
                    })
                  }
                  inputProps={{ dir: "ltr" }}
                  fullWidth
                />
              </Box>
            </Box>

            <Divider />

            {/* البيانات الطبية الحيوية */}
            <Box>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                sx={{ mb: 2 }}
              >
                <MonitorHeartOutlinedIcon color="primary" fontSize="small" />
                <Typography variant="subtitle1" fontWeight={700}>
                  {t("medicalInfo")}
                </Typography>
              </Stack>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "1fr 1.5fr 1.5fr" },
                  gap: 2.5,
                }}
              >
                <TextField
                  select
                  label={t("bloodType")}
                  value={formData.bloodType}
                  onChange={(e) =>
                    setFormData({ ...formData, bloodType: e.target.value })
                  }
                  SelectProps={{ MenuProps: { disableScrollLock: true } }}
                  fullWidth
                >
                  {BLOOD_TYPES.map((bt) => (
                    <MenuItem key={bt} value={bt} dir="ltr">
                      {bt}
                    </MenuItem>
                  ))}
                </TextField>

                <TextField
                  label={t("allergies")}
                  value={formData.allergies}
                  onChange={(e) =>
                    setFormData({ ...formData, allergies: e.target.value })
                  }
                  fullWidth
                />

                <TextField
                  label={t("chronicConditions")}
                  value={formData.chronicConditions}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      chronicConditions: e.target.value,
                    })
                  }
                  fullWidth
                />
              </Box>
            </Box>

            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                startIcon={<SaveOutlinedIcon />}
                sx={{ px: 4 }}
              >
                {t("save")}
              </Button>
            </Box>
          </Stack>
        </form>
      </Paper>

      {/* سجل الزيارات والوصفات الطبية الخاصة بالمريض */}
      <Typography variant="h6" sx={{ mb: 2 }}>
        {t("visitHistory")}
      </Typography>

      {myRecords.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: "center" }}>
          <Typography variant="body2" color="text.secondary">
            {t("noMedicalRecords")}
          </Typography>
        </Paper>
      ) : (
        <Stack spacing={2.5}>
          {myRecords.map((rec) => (
            <Paper key={rec.id} sx={{ p: { xs: 2.2, sm: 3 } }}>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                flexWrap="wrap"
                useFlexGap
                sx={{ mb: 1.5 }}
              >
                <Chip
                  icon={<LocalHospitalIcon sx={{ fontSize: 16 }} />}
                  label={rec.clinicName}
                  size="small"
                  color="primary"
                  variant="outlined"
                  sx={{ fontWeight: 600 }}
                />
                <Typography variant="body2" fontWeight={600}>
                  {rec.doctorName}
                </Typography>
                <Typography variant="caption" color="text.secondary" dir="ltr">
                  • {rec.date}
                </Typography>
              </Stack>

              <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1.5 }}>
                {rec.diagnosis}
              </Typography>

              <Divider sx={{ my: 1.5 }} />

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                  gap: 2,
                }}
              >
                <Box
                  sx={{
                    p: 1.8,
                    borderRadius: 2,
                    bgcolor: "#F8FAFC",
                    border: "1px solid #E2E8F0",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.8,
                      mb: 0.5,
                      color: "secondary.main",
                    }}
                  >
                    <MedicationIcon fontSize="small" />
                    <Typography variant="caption" fontWeight={700}>
                      {t("prescription")}
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ whiteSpace: "pre-line" }}>
                    {rec.prescription || "—"}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    p: 1.8,
                    borderRadius: 2,
                    bgcolor: "#F8FAFC",
                    border: "1px solid #E2E8F0",
                  }}
                >
                  <Typography
                    variant="caption"
                    fontWeight={700}
                    color="text.secondary"
                    display="block"
                    sx={{ mb: 0.5 }}
                  >
                    {t("clinicalNotes")}
                  </Typography>
                  <Typography variant="body2" sx={{ whiteSpace: "pre-line" }}>
                    {rec.notes || "—"}
                  </Typography>
                </Box>
              </Box>
            </Paper>
          ))}
        </Stack>
      )}
    </Box>
  );
}
