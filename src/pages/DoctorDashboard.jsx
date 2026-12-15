import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { useLanguage } from "../context/LanguageContext";
import { useConfirm } from "../context/ConfirmContext";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  InputAdornment,
} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import EditNoteIcon from "@mui/icons-material/EditNote";
import FolderSharedOutlinedIcon from "@mui/icons-material/FolderSharedOutlined";
import TodayOutlinedIcon from "@mui/icons-material/TodayOutlined";
import PendingActionsOutlinedIcon from "@mui/icons-material/PendingActionsOutlined";
import TaskAltOutlinedIcon from "@mui/icons-material/TaskAltOutlined";
import PaidOutlinedIcon from "@mui/icons-material/PaidOutlined";
import SearchIcon from "@mui/icons-material/Search";

export default function DoctorDashboard() {
  const { user } = useAuth();
  const { users, appointments, updateAppointmentStatus } = useData();
  const { t, lang } = useLanguage();
  const { showToast } = useConfirm();
  const navigate = useNavigate();

  const [noteDialogOpen, setNoteDialogOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);
  const [noteText, setNoteText] = useState("");

  // حالات البحث والفلترة
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const doctorRecord = useMemo(() => {
    return users.find((u) => u.username === user?.username) || user || {};
  }, [users, user]);

  const doctorAppointments = useMemo(() => {
    return appointments.filter((a) => a.doctorUsername === user?.username);
  }, [appointments, user]);

  // حساب الإحصائيات والكشفيات التقديرية
  const stats = useMemo(() => {
    const todayStr = new Date().toISOString().split("T")[0];
    const todayCount = doctorAppointments.filter(
      (a) => a.date === todayStr && a.status !== "Cancelled",
    ).length;
    const pendingCount = doctorAppointments.filter(
      (a) => a.status === "Pending",
    ).length;
    const completedCount = doctorAppointments.filter(
      (a) => a.status === "Completed",
    ).length;
    const fee = Number(doctorRecord?.consultationFee) || 0;
    const estimatedRevenue = completedCount * fee;

    return {
      todayCount,
      pendingCount,
      completedCount,
      estimatedRevenue,
      fee,
    };
  }, [doctorAppointments, doctorRecord]);

  // تصفية المواعيد حسب البحث والحالة
  const filteredAppointments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return doctorAppointments.filter((app) => {
      const matchesStatus =
        statusFilter === "ALL" || app.status === statusFilter;
      const matchesQuery =
        !q ||
        app.patientName?.toLowerCase().includes(q) ||
        app.clinicName?.toLowerCase().includes(q) ||
        app.clinicType?.toLowerCase().includes(q) ||
        app.notes?.toLowerCase().includes(q) ||
        app.date?.includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [doctorAppointments, searchQuery, statusFilter]);

  const openNoteModal = (app) => {
    setSelectedApp(app);
    setNoteText(app.notes || "");
    setNoteDialogOpen(true);
  };

  const handleSaveNote = (e) => {
    e.preventDefault();
    if (!selectedApp) return;
    updateAppointmentStatus(selectedApp.id, selectedApp.status, noteText);
    setNoteDialogOpen(false);
    setSelectedApp(null);
    showToast(
      lang === "ar" ? "تم حفظ الملاحظة الطبية" : "Clinical note saved",
      "success",
    );
  };

  const handleStatusChange = (id, newStatus) => {
    updateAppointmentStatus(id, newStatus);
    showToast(
      newStatus === "Completed"
        ? lang === "ar"
          ? "تم إتمام الموعد بنجاح"
          : "Appointment marked as completed"
        : lang === "ar"
          ? "تم إلغاء الموعد"
          : "Appointment cancelled",
      newStatus === "Completed" ? "success" : "info",
    );
  };

  const statusColor = {
    Pending: "warning",
    Completed: "success",
    Cancelled: "error",
  };

  const kpiCards = [
    {
      title: lang === "ar" ? "مواعيد اليوم" : "Today's Visits",
      value: stats.todayCount,
      icon: <TodayOutlinedIcon />,
      color: "#0284C7",
      bg: "#E0F2FE",
    },
    {
      title: t("pendingRequests"),
      value: stats.pendingCount,
      icon: <PendingActionsOutlinedIcon />,
      color: "#D97706",
      bg: "#FEF3C7",
    },
    {
      title: lang === "ar" ? "الزيارات المكتملة" : "Completed Visits",
      value: stats.completedCount,
      icon: <TaskAltOutlinedIcon />,
      color: "#059669",
      bg: "#D1FAE5",
    },
    {
      title:
        lang === "ar" ? "إجمالي الكشفيات التقديرية" : "Estimated Earnings",
      value: `$${stats.estimatedRevenue}`,
      subtitle:
        stats.fee > 0
          ? lang === "ar"
            ? `الكشفية: $${stats.fee}`
            : `Fee: $${stats.fee}/visit`
          : lang === "ar"
            ? "حدد الكشفية من ملفك"
            : "Set fee in profile",
      icon: <PaidOutlinedIcon />,
      color: "#7C3AED",
      bg: "#EDE9FE",
    },
  ];

  const filterOptions = [
    { value: "ALL", label: lang === "ar" ? "الكل" : "All" },
    { value: "Pending", label: t("Pending") },
    { value: "Completed", label: t("Completed") },
    { value: "Cancelled", label: t("Cancelled") },
  ];

  return (
    <Box sx={{ width: "100%", maxWidth: "100%", minWidth: 0 }}>
      <Box sx={{ mb: 3.5 }}>
        <Typography
          variant="h5"
          gutterBottom
          sx={{
            fontSize: { xs: "1.25rem", sm: "1.5rem" },
            wordBreak: "break-word",
          }}
        >
          {t("doctorWorkspace")}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {t("doctorWorkspaceSub")}
        </Typography>
      </Box>

      {/* بطاقات الإحصائيات والكشفيات (Doctor KPIs) */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: { xs: 2, sm: 2.5 },
          mb: 3.5,
        }}
      >
        {kpiCards.map((card, idx) => (
          <Paper
            key={idx}
            sx={{
              p: { xs: 2, sm: 2.5 },
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              minWidth: 0,
            }}
          >
            <Box sx={{ minWidth: 0 }}>
              <Typography
                variant="body2"
                color="text.secondary"
                fontWeight={600}
                sx={{ mb: 0.5 }}
              >
                {card.title}
              </Typography>
              <Typography variant="h5" fontWeight={800}>
                <Box
                  component="span"
                  dir="ltr"
                  sx={{ display: "inline-block" }}
                >
                  {card.value}
                </Box>
              </Typography>
              {card.subtitle && (
                <Typography
                  variant="caption"
                  color="text.secondary"
                  display="block"
                  sx={{ mt: 0.3 }}
                >
                  {card.subtitle}
                </Typography>
              )}
            </Box>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2.5,
                bgcolor: card.bg,
                color: card.color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {card.icon}
            </Box>
          </Paper>
        ))}
      </Box>

      {/* شريط البحث والفلترة الفورية */}
      <Paper sx={{ p: 2, mb: 2.5 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "stretch", md: "center" },
            gap: 2,
          }}
        >
          <TextField
            size="small"
            fullWidth
            placeholder={
              lang === "ar"
                ? "بحث باسم المريض، العيادة، أو التاريخ..."
                : "Search by patient, clinic, or date..."
            }
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{ flex: { md: "1 1 320px" }, maxWidth: { md: 420 } }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" color="action" />
                </InputAdornment>
              ),
            }}
          />

          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {filterOptions.map((opt) => {
              const active = statusFilter === opt.value;
              return (
                <Chip
                  key={opt.value}
                  label={opt.label}
                  onClick={() => setStatusFilter(opt.value)}
                  color={active ? "primary" : "default"}
                  variant={active ? "filled" : "outlined"}
                  sx={{ fontWeight: 600, cursor: "pointer" }}
                />
              );
            })}
          </Stack>
        </Box>
      </Paper>

      {/* جدول مواعيد الطبيب */}
      <TableContainer
        component={Paper}
        sx={{ width: "100%", maxWidth: "100%", overflowX: "auto" }}
      >
        <Table sx={{ minWidth: 920 }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {t("patient")}
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {t("clinicType")}
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {t("clinicName")}
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {t("dateAndTime")}
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>{t("notes")}</TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>{t("status")}</TableCell>
              <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                {t("actions")}
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredAppointments.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  align="center"
                  sx={{ py: 4, color: "text.secondary" }}
                >
                  {doctorAppointments.length === 0
                    ? t("noDoctorAppointments")
                    : lang === "ar"
                      ? "لا توجد نتائج مطابقة للبحث أو الفلتر المحدد."
                      : "No appointments match your search or filter."}
                </TableCell>
              </TableRow>
            ) : (
              filteredAppointments.map((app) => (
                <TableRow key={app.id} hover>
                  <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap" }}>
                    <Button
                      variant="text"
                      size="small"
                      onClick={() =>
                        navigate(`/doctor/patient/${app.patientUsername}`)
                      }
                      sx={{
                        fontWeight: 700,
                        p: 0,
                        minWidth: "auto",
                        textDecoration: "underline",
                      }}
                    >
                      {app.patientName}
                    </Button>
                  </TableCell>
                  <TableCell sx={{ whiteSpace: "nowrap" }}>
                    {app.clinicType}
                  </TableCell>
                  <TableCell sx={{ whiteSpace: "nowrap" }}>
                    {app.clinicName}
                  </TableCell>
                  <TableCell dir="ltr" sx={{ whiteSpace: "nowrap" }}>
                    {app.date} • {app.time}
                  </TableCell>
                  <TableCell sx={{ maxWidth: 200 }}>
                    {app.notes || "—"}
                  </TableCell>
                  <TableCell sx={{ whiteSpace: "nowrap" }}>
                    <Chip
                      label={t(app.status)}
                      color={statusColor[app.status] || "default"}
                      size="small"
                      sx={{ fontWeight: 600 }}
                    />
                  </TableCell>
                  <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                    <Stack
                      direction="row"
                      spacing={1}
                      justifyContent="flex-end"
                    >
                      <Button
                        size="small"
                        variant="outlined"
                        color="info"
                        startIcon={<FolderSharedOutlinedIcon />}
                        onClick={() =>
                          navigate(`/doctor/patient/${app.patientUsername}`)
                        }
                      >
                        {t("viewMedicalFile")}
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        color="success"
                        disabled={app.status === "Completed"}
                        startIcon={<CheckCircleOutlineIcon />}
                        onClick={() => handleStatusChange(app.id, "Completed")}
                      >
                        {t("complete")}
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        color="error"
                        disabled={app.status === "Cancelled"}
                        startIcon={<CancelOutlinedIcon />}
                        onClick={() => handleStatusChange(app.id, "Cancelled")}
                      >
                        {t("cancel")}
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        color="primary"
                        startIcon={<EditNoteIcon />}
                        onClick={() => openNoteModal(app)}
                      >
                        {t("note")}
                      </Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog
        open={noteDialogOpen}
        onClose={() => setNoteDialogOpen(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>
          {t("clinicalNoteTitle")} — {selectedApp?.patientName}
        </DialogTitle>
        <form onSubmit={handleSaveNote}>
          <DialogContent>
            <TextField
              label={t("medicalNotesLabel")}
              multiline
              rows={3}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              fullWidth
              sx={{ mt: 1 }}
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setNoteDialogOpen(false)} color="inherit">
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