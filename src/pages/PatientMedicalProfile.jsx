import React, { useState, useMemo, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { useLanguage } from "../context/LanguageContext";
import { useConfirm } from "../context/ConfirmContext";
import {
  Box,
  Typography,
  Paper,
  Button,
  Stack,
  Chip,
  TextField,
  MenuItem,
  Divider,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import MedicationIcon from "@mui/icons-material/Medication";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import BloodtypeIcon from "@mui/icons-material/Bloodtype";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import MonitorHeartOutlinedIcon from "@mui/icons-material/MonitorHeartOutlined";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ContactPhoneOutlinedIcon from "@mui/icons-material/ContactPhoneOutlined";

const BLOOD_TYPES = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-", "—"];

const escapeHtml = (str) =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export default function PatientMedicalProfile() {
  const { username } = useParams();
  const navigate = useNavigate();
  const { user: doctorUser } = useAuth();
  const {
    patients,
    appointments,
    medicalRecords,
    clinics,
    addMedicalRecord,
    deleteMedicalRecord,
    updatePatientMedicalInfo,
  } = useData();
  const { t, dir, lang } = useLanguage();
  const { confirmAction, showToast } = useConfirm();

  const patientAppointments = useMemo(() => {
    return appointments.filter((a) => a.patientUsername === username);
  }, [appointments, username]);

  const patientInfo = useMemo(() => {
    const found = patients.find((p) => p.username === username);
    if (found) return found;
    const fallbackName = patientAppointments[0]?.patientName || username;
    return {
      name: fallbackName,
      username,
      age: "—",
      phone: "—",
      gender: "Male",
      city: "",
      address: "",
      emergencyContactName: "",
      emergencyContactPhone: "",
      bloodType: "—",
      allergies: "None",
      chronicConditions: "None",
    };
  }, [patients, username, patientAppointments]);

  const patientRecords = useMemo(() => {
    return medicalRecords.filter((r) => r.patientUsername === username);
  }, [medicalRecords, username]);

  const doctorClinicName = useMemo(() => {
    const docClinic = clinics.find(
      (c) =>
        c.doctorUsername === doctorUser?.username ||
        (c.doctors || []).some((d) => d.username === doctorUser?.username),
    );
    return docClinic?.name || (lang === "ar" ? "العيادة التخصصية" : "Clinic");
  }, [clinics, doctorUser, lang]);

  const [recordForm, setRecordForm] = useState({
    diagnosis: "",
    prescription: "",
    notes: "",
  });

  const [editMedicalOpen, setEditMedicalOpen] = useState(false);
  const [medicalForm, setMedicalForm] = useState({
    bloodType: "—",
    allergies: "",
    chronicConditions: "",
  });

  useEffect(() => {
    setMedicalForm({
      bloodType: patientInfo.bloodType || "—",
      allergies: patientInfo.allergies || "None",
      chronicConditions: patientInfo.chronicConditions || "None",
    });
  }, [patientInfo]);

  const handleAddRecord = (e) => {
    e.preventDefault();
    if (!recordForm.diagnosis.trim()) return;

    const today = new Date().toISOString().split("T")[0];
    addMedicalRecord({
      patientUsername: username,
      patientName: patientInfo.name,
      doctorName: doctorUser?.name || "Doctor",
      doctorUsername: doctorUser?.username || "",
      clinicName: doctorClinicName,
      date: today,
      diagnosis: recordForm.diagnosis.trim(),
      prescription: recordForm.prescription.trim(),
      notes: recordForm.notes.trim(),
    });

    setRecordForm({ diagnosis: "", prescription: "", notes: "" });
    showToast(t("recordAddedSuccess"), "success");
  };

  const handleSaveMedicalInfo = (e) => {
    e.preventDefault();
    updatePatientMedicalInfo(username, patientInfo.name, medicalForm);
    setEditMedicalOpen(false);
    showToast(t("medicalInfoUpdated"), "success");
  };

  const handleExportPdf = () => {
    const isAr = lang === "ar";
    const todayStr = new Date().toISOString().split("T")[0];
    const genderLabel = patientInfo.gender === "Male" ? t("male") : t("female");
    const fullAddress =
      [patientInfo.city, patientInfo.address].filter(Boolean).join(" — ") ||
      "—";
    const emergencyInfo =
      [patientInfo.emergencyContactName, patientInfo.emergencyContactPhone]
        .filter(Boolean)
        .join(" • ") || "—";

    const recordsHtml =
      patientRecords.length === 0
        ? `<p class="empty">${escapeHtml(t("noMedicalRecords"))}</p>`
        : patientRecords
            .map(
              (rec) => `
          <div class="record-card">
            <div class="record-header">
              <div>
                <strong>${escapeHtml(rec.diagnosis)}</strong>
                <div class="meta">${escapeHtml(rec.clinicName)} — ${escapeHtml(rec.doctorName)}</div>
              </div>
              <span class="date-badge" dir="ltr">${escapeHtml(rec.date)}</span>
            </div>
            <div class="record-grid">
              <div class="box">
                <div class="box-title">${escapeHtml(t("prescription"))}</div>
                <div class="box-body">${escapeHtml(rec.prescription || "—")}</div>
              </div>
              <div class="box">
                <div class="box-title">${escapeHtml(t("clinicalNotes"))}</div>
                <div class="box-body">${escapeHtml(rec.notes || "—")}</div>
              </div>
            </div>
          </div>
        `,
            )
            .join("");

    const appointmentsHtml =
      patientAppointments.length === 0
        ? `<tr><td colspan="5" style="text-align:center;color:#64748B;">${escapeHtml(
            t("noAppointmentsYet"),
          )}</td></tr>`
        : patientAppointments
            .map(
              (app) => `
          <tr>
            <td>${escapeHtml(app.clinicType)}</td>
            <td>${escapeHtml(app.clinicName)}</td>
            <td>${escapeHtml(app.doctorName)}</td>
            <td dir="ltr">${escapeHtml(app.date)} • ${escapeHtml(app.time)}</td>
            <td>${escapeHtml(t(app.status))}</td>
          </tr>
        `,
            )
            .join("");

    const htmlContent = `
      <!DOCTYPE html>
      <html lang="${lang}" dir="${dir}">
      <head>
        <meta charset="UTF-8" />
        <title>Medical_File_${escapeHtml(patientInfo.name)}</title>
        <style>
          @page { size: A4; margin: 16mm; }
          * { box-sizing: border-box; }
          body {
            font-family: 'Segoe UI', Tahoma, Arial, sans-serif;
            color: #0F172A;
            margin: 0;
            padding: 0;
            line-height: 1.55;
            direction: ${dir};
          }
          .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 2px solid #0284C7;
            padding-bottom: 14px;
            margin-bottom: 20px;
          }
          .brand { font-size: 22px; font-weight: 800; color: #0284C7; }
          .sub { font-size: 12px; color: #64748B; }
          .doc-info { text-align: ${isAr ? "left" : "right"}; font-size: 12px; color: #334155; }
          .section-title {
            font-size: 15px;
            font-weight: 700;
            color: #0F172A;
            margin: 22px 0 10px;
            padding-${isAr ? "right" : "left"}: 10px;
            border-${isAr ? "right" : "left"}: 4px solid #0284C7;
          }
          .patient-box {
            background: #F8FAFC;
            border: 1px solid #E2E8F0;
            border-radius: 8px;
            padding: 14px 16px;
          }
          .patient-top {
            display: flex;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px;
            padding-bottom: 10px;
            border-bottom: 1px solid #E2E8F0;
            margin-bottom: 12px;
            font-size: 13px;
          }
          .vitals {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
          }
          .vital-item {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 6px;
            padding: 8px 12px;
          }
          .vital-label { font-size: 11px; color: #64748B; font-weight: 600; }
          .vital-val { font-size: 13px; font-weight: 700; margin-top: 2px; }
          .record-card {
            border: 1px solid #CBD5E1;
            border-radius: 8px;
            padding: 12px 14px;
            margin-bottom: 12px;
            page-break-inside: avoid;
          }
          .record-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 10px;
          }
          .meta { font-size: 12px; color: #475569; margin-top: 2px; }
          .date-badge {
            background: #E0F2FE;
            color: #0369A1;
            font-size: 11px;
            font-weight: 700;
            padding: 3px 8px;
            border-radius: 4px;
          }
          .record-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }
          .box {
            background: #F8FAFC;
            border: 1px solid #E2E8F0;
            border-radius: 6px;
            padding: 8px 10px;
          }
          .box-title { font-size: 11px; font-weight: 700; color: #0284C7; margin-bottom: 4px; }
          .box-body { font-size: 12px; white-space: pre-line; }
          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 12px;
            margin-top: 8px;
          }
          th, td {
            border: 1px solid #E2E8F0;
            padding: 8px 10px;
            text-align: ${isAr ? "right" : "left"};
          }
          th { background: #F1F5F9; font-weight: 700; }
          .empty { color: #64748B; font-size: 13px; }
          .footer {
            margin-top: 28px;
            padding-top: 10px;
            border-top: 1px solid #E2E8F0;
            display: flex;
            justify-content: space-between;
            font-size: 11px;
            color: #64748B;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="brand">${escapeHtml(t("appName"))}</div>
            <div class="sub">${escapeHtml(t("patientMedicalProfile"))}</div>
          </div>
          <div class="doc-info">
            <div><strong>${escapeHtml(doctorUser?.name || "")}</strong></div>
            <div>${escapeHtml(doctorClinicName)}</div>
            <div dir="ltr">${todayStr}</div>
          </div>
        </div>

        <div class="section-title">${escapeHtml(t("medicalInfo"))}</div>
        <div class="patient-box">
          <div class="patient-top">
            <div><strong>${escapeHtml(t("fullName"))}:</strong> ${escapeHtml(patientInfo.name)}</div>
            <div><strong>${escapeHtml(t("gender"))}:</strong> ${escapeHtml(genderLabel)}</div>
            <div><strong>${escapeHtml(t("age"))}:</strong> ${escapeHtml(patientInfo.age)}</div>
            <div><strong>${escapeHtml(t("phone"))}:</strong> <span dir="ltr">${escapeHtml(patientInfo.phone)}</span></div>
            <div><strong>${escapeHtml(t("address"))}:</strong> ${escapeHtml(fullAddress)}</div>
            <div><strong>${escapeHtml(t("emergencyContactSection"))}:</strong> ${escapeHtml(emergencyInfo)}</div>
          </div>
          <div class="vitals">
            <div class="vital-item">
              <div class="vital-label">${escapeHtml(t("bloodType"))}</div>
              <div class="vital-val" dir="ltr">${escapeHtml(patientInfo.bloodType || "—")}</div>
            </div>
            <div class="vital-item">
              <div class="vital-label">${escapeHtml(t("allergies"))}</div>
              <div class="vital-val">${escapeHtml(patientInfo.allergies || "None")}</div>
            </div>
            <div class="vital-item">
              <div class="vital-label">${escapeHtml(t("chronicConditions"))}</div>
              <div class="vital-val">${escapeHtml(patientInfo.chronicConditions || "None")}</div>
            </div>
          </div>
        </div>

        <div class="section-title">${escapeHtml(t("visitHistory"))}</div>
        ${recordsHtml}

        <div class="section-title">${escapeHtml(t("appointmentHistory"))}</div>
        <table>
          <thead>
            <tr>
              <th>${escapeHtml(t("clinicType"))}</th>
              <th>${escapeHtml(t("clinicName"))}</th>
              <th>${escapeHtml(t("doctor"))}</th>
              <th>${escapeHtml(t("dateAndTime"))}</th>
              <th>${escapeHtml(t("status"))}</th>
            </tr>
          </thead>
          <tbody>
            ${appointmentsHtml}
          </tbody>
        </table>

        <div class="footer">
          <span>${escapeHtml(t("appName"))} — ${escapeHtml(t("appSubtitle"))}</span>
          <span dir="ltr">${todayStr}</span>
        </div>

        <script>
          window.onload = function() {
            window.focus();
            window.print();
          };
        </script>
      </body>
      </html>
    `;

    const printWindow = window.open("", "_blank", "width=900,height=750");
    if (printWindow) {
      printWindow.document.open();
      printWindow.document.write(htmlContent);
      printWindow.document.close();
    }
  };

  const statusColor = {
    Pending: "warning",
    Completed: "success",
    Cancelled: "error",
  };

  const fullAddressDisplay = [patientInfo.city, patientInfo.address]
    .filter(Boolean)
    .join(" — ");

  return (
    <Box sx={{ width: "100%", maxWidth: "100%", minWidth: 0 }}>
      {/* شريط العنوان وأزرار التحكم */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "stretch", sm: "center" },
          gap: 2,
          mb: 3.5,
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Button
            variant="text"
            size="small"
            startIcon={dir === "rtl" ? <ArrowForwardIcon /> : <ArrowBackIcon />}
            onClick={() =>
              navigate(doctorUser?.role === "doctor" ? "/doctor" : "/patients")
            }
            sx={{ mb: 1, px: 0, fontWeight: 600 }}
          >
            {doctorUser?.role === "doctor"
              ? t("backToDoctorPortal")
              : t("patients")}
          </Button>
          <Typography
            variant="h5"
            sx={{
              fontSize: { xs: "1.25rem", sm: "1.5rem" },
              wordBreak: "break-word",
            }}
          >
            {t("patientMedicalProfile")}
          </Typography>
        </Box>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          useFlexGap
          sx={{ width: { xs: "100%", sm: "auto" }, flexShrink: 0 }}
        >
          <Button
            variant="contained"
            color="secondary"
            size="small"
            startIcon={<PictureAsPdfOutlinedIcon />}
            onClick={handleExportPdf}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            {t("downloadPdf")}
          </Button>

          <Button
            variant="outlined"
            size="small"
            startIcon={<EditOutlinedIcon />}
            onClick={() => setEditMedicalOpen(true)}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            {t("editMedicalInfo")}
          </Button>
        </Stack>
      </Box>

      {/* بطاقة معلومات المريض والبيانات الطبية الحيوية */}
      <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 4, overflow: "hidden" }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "flex-start", md: "center" },
            justifyContent: "space-between",
            gap: 2,
            pb: 2.5,
            borderBottom: "1px solid #F1F5F9",
            minWidth: 0,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: { xs: "flex-start", sm: "center" },
              gap: { xs: 1.5, sm: 2 },
              width: "100%",
              minWidth: 0,
            }}
          >
            <Avatar
              sx={{
                width: { xs: 46, sm: 56 },
                height: { xs: 46, sm: 56 },
                bgcolor: "primary.main",
                fontSize: { xs: 20, sm: 22 },
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {patientInfo.name?.charAt(0)}
            </Avatar>

            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                variant="h6"
                sx={{ fontWeight: 700, wordBreak: "break-word" }}
              >
                {patientInfo.name}
              </Typography>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={{ xs: 0.8, sm: 1.8 }}
                flexWrap="wrap"
                useFlexGap
                sx={{ mt: 0.8, color: "text.secondary" }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.6 }}>
                  <PersonOutlineIcon fontSize="small" sx={{ flexShrink: 0 }} />
                  <Typography variant="body2">
                    {patientInfo.gender === "Male" ? t("male") : t("female")} •{" "}
                    {patientInfo.age} {lang === "ar" ? "سنة" : "yrs"}
                  </Typography>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", gap: 0.6 }}>
                  <PhoneOutlinedIcon fontSize="small" sx={{ flexShrink: 0 }} />
                  <Typography variant="body2" dir="ltr">
                    {patientInfo.phone}
                  </Typography>
                </Box>

                {fullAddressDisplay && (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 0.6,
                      minWidth: 0,
                    }}
                  >
                    <LocationOnOutlinedIcon
                      fontSize="small"
                      color="primary"
                      sx={{ mt: 0.2, flexShrink: 0 }}
                    />
                    <Typography
                      variant="body2"
                      sx={{ wordBreak: "break-word" }}
                    >
                      {fullAddressDisplay}
                    </Typography>
                  </Box>
                )}

                {(patientInfo.emergencyContactName ||
                  patientInfo.emergencyContactPhone) && (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 0.6,
                      minWidth: 0,
                    }}
                  >
                    <ContactPhoneOutlinedIcon
                      fontSize="small"
                      color="error"
                      sx={{ mt: 0.2, flexShrink: 0 }}
                    />
                    <Typography
                      variant="body2"
                      sx={{ wordBreak: "break-word" }}
                    >
                      {patientInfo.emergencyContactName}{" "}
                      {patientInfo.emergencyContactPhone ? (
                        <span dir="ltr">
                          ({patientInfo.emergencyContactPhone})
                        </span>
                      ) : (
                        ""
                      )}
                    </Typography>
                  </Box>
                )}
              </Stack>
            </Box>
          </Box>

          <Chip
            label={`@${username}`}
            variant="outlined"
            color="primary"
            size="small"
            dir="ltr"
            sx={{ fontWeight: 600, flexShrink: 0 }}
          />
        </Box>

        {/* المؤشرات الطبية الأساسية */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
            gap: 2,
            pt: 2.5,
          }}
        >
          <Box
            sx={{
              p: 2,
              borderRadius: 2.5,
              bgcolor: "#FEF2F2",
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              minWidth: 0,
            }}
          >
            <BloodtypeIcon sx={{ color: "#DC2626", flexShrink: 0 }} />
            <Box sx={{ minWidth: 0 }}>
              <Typography
                variant="caption"
                color="text.secondary"
                fontWeight={600}
                display="block"
              >
                {t("bloodType")}
              </Typography>
              <Typography variant="subtitle1" fontWeight={700}>
                <Box
                  component="span"
                  dir="ltr"
                  sx={{ display: "inline-block" }}
                >
                  {patientInfo.bloodType || "—"}
                </Box>
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              p: 2,
              borderRadius: 2.5,
              bgcolor: "#FFFBEB",
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              minWidth: 0,
            }}
          >
            <WarningAmberIcon sx={{ color: "#D97706", flexShrink: 0 }} />
            <Box sx={{ minWidth: 0 }}>
              <Typography
                variant="caption"
                color="text.secondary"
                fontWeight={600}
                display="block"
              >
                {t("allergies")}
              </Typography>
              <Typography
                variant="subtitle2"
                fontWeight={700}
                sx={{ wordBreak: "break-word" }}
              >
                {patientInfo.allergies || "None"}
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              p: 2,
              borderRadius: 2.5,
              bgcolor: "#F0F9FF",
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              minWidth: 0,
            }}
          >
            <MonitorHeartOutlinedIcon
              sx={{ color: "#0284C7", flexShrink: 0 }}
            />
            <Box sx={{ minWidth: 0 }}>
              <Typography
                variant="caption"
                color="text.secondary"
                fontWeight={600}
                display="block"
              >
                {t("chronicConditions")}
              </Typography>
              <Typography
                variant="subtitle2"
                fontWeight={700}
                sx={{ wordBreak: "break-word" }}
              >
                {patientInfo.chronicConditions || "None"}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Paper>

      {/* نموذج إضافة تشخيص ووصفة طبية جديدة */}
      <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2.5 }}>
          {t("addMedicalRecord")}
        </Typography>
        <form onSubmit={handleAddRecord}>
          <Stack spacing={2.5}>
            <TextField
              label={t("diagnosis")}
              value={recordForm.diagnosis}
              onChange={(e) =>
                setRecordForm({ ...recordForm, diagnosis: e.target.value })
              }
              fullWidth
              required
            />

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                gap: 2.5,
              }}
            >
              <TextField
                label={t("prescription")}
                multiline
                rows={3}
                value={recordForm.prescription}
                onChange={(e) =>
                  setRecordForm({ ...recordForm, prescription: e.target.value })
                }
                fullWidth
              />

              <TextField
                label={t("clinicalNotes")}
                multiline
                rows={3}
                value={recordForm.notes}
                onChange={(e) =>
                  setRecordForm({ ...recordForm, notes: e.target.value })
                }
                fullWidth
              />
            </Box>

            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
              <Button
                type="submit"
                variant="contained"
                startIcon={<AddCircleOutlineIcon />}
                sx={{ width: { xs: "100%", sm: "auto" }, px: 3 }}
              >
                {t("save")}
              </Button>
            </Box>
          </Stack>
        </form>
      </Paper>

      {/* سجل الزيارات الطبية والوصفات السابقة */}
      <Typography variant="h6" sx={{ mb: 2 }}>
        {t("visitHistory")}
      </Typography>

      {patientRecords.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: "center", mb: 4 }}>
          <Typography variant="body2" color="text.secondary">
            {t("noMedicalRecords")}
          </Typography>
        </Paper>
      ) : (
        <Stack spacing={2.5} sx={{ mb: 4 }}>
          {patientRecords.map((rec) => (
            <Paper key={rec.id} sx={{ p: { xs: 2, sm: 3 }, minWidth: 0 }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "space-between",
                  alignItems: { xs: "flex-start", sm: "center" },
                  gap: 1,
                  mb: 1.5,
                }}
              >
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  flexWrap="wrap"
                  useFlexGap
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
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    dir="ltr"
                  >
                    • {rec.date}
                  </Typography>
                </Stack>

                {(rec.doctorUsername === doctorUser?.username ||
                  doctorUser?.role === "admin" ||
                  doctorUser?.isAdmin) && (
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() =>
                      confirmAction({
                        type: "delete",
                        onConfirm: () => deleteMedicalRecord(rec.id),
                      })
                    }
                  >
                    <DeleteOutlineIcon fontSize="small" />
                  </IconButton>
                )}
              </Box>

              <Typography
                variant="subtitle1"
                fontWeight={700}
                sx={{ mb: 1.5, wordBreak: "break-word" }}
              >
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
                    minWidth: 0,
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
                  <Typography
                    variant="body2"
                    sx={{ whiteSpace: "pre-line", wordBreak: "break-word" }}
                  >
                    {rec.prescription || "—"}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    p: 1.8,
                    borderRadius: 2,
                    bgcolor: "#F8FAFC",
                    border: "1px solid #E2E8F0",
                    minWidth: 0,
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
                  <Typography
                    variant="body2"
                    sx={{ whiteSpace: "pre-line", wordBreak: "break-word" }}
                  >
                    {rec.notes || "—"}
                  </Typography>
                </Box>
              </Box>
            </Paper>
          ))}
        </Stack>
      )}

      {/* جدول مواعيد المريض السابقة والحالية */}
      <Typography variant="h6" sx={{ mb: 2 }}>
        {t("appointmentHistory")}
      </Typography>
      <TableContainer
        component={Paper}
        sx={{ width: "100%", maxWidth: "100%", overflowX: "auto" }}
      >
        <Table sx={{ minWidth: 640 }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {t("clinicType")}
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {t("clinicName")}
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>{t("doctor")}</TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {t("dateAndTime")}
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>{t("notes")}</TableCell>
              <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                {t("status")}
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {patientAppointments.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  align="center"
                  sx={{ py: 3.5, color: "text.secondary" }}
                >
                  {t("noAppointmentsYet")}
                </TableCell>
              </TableRow>
            ) : (
              patientAppointments.map((app) => (
                <TableRow key={app.id} hover>
                  <TableCell sx={{ whiteSpace: "nowrap" }}>
                    {app.clinicType}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap" }}>
                    {app.clinicName}
                  </TableCell>
                  <TableCell sx={{ whiteSpace: "nowrap" }}>
                    {app.doctorName}
                  </TableCell>
                  <TableCell dir="ltr" sx={{ whiteSpace: "nowrap" }}>
                    {app.date} • {app.time}
                  </TableCell>
                  <TableCell sx={{ maxWidth: 220 }}>
                    {app.notes || "—"}
                  </TableCell>
                  <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                    <Chip
                      label={t(app.status)}
                      color={statusColor[app.status] || "default"}
                      size="small"
                      sx={{ fontWeight: 600 }}
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* نافذة تعديل البيانات الطبية الأساسية */}
      <Dialog
        open={editMedicalOpen}
        onClose={() => setEditMedicalOpen(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>{t("editMedicalInfo")}</DialogTitle>
        <form onSubmit={handleSaveMedicalInfo}>
          <DialogContent>
            <Stack spacing={2.5} sx={{ mt: 1 }}>
              <TextField
                select
                label={t("bloodType")}
                value={medicalForm.bloodType}
                onChange={(e) =>
                  setMedicalForm({ ...medicalForm, bloodType: e.target.value })
                }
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
                value={medicalForm.allergies}
                onChange={(e) =>
                  setMedicalForm({ ...medicalForm, allergies: e.target.value })
                }
                fullWidth
              />

              <TextField
                label={t("chronicConditions")}
                value={medicalForm.chronicConditions}
                onChange={(e) =>
                  setMedicalForm({
                    ...medicalForm,
                    chronicConditions: e.target.value,
                  })
                }
                fullWidth
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button onClick={() => setEditMedicalOpen(false)} color="inherit">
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