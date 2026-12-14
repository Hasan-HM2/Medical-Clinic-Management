import React, { useState, useMemo } from "react";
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
  MenuItem,
} from "@mui/material";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";

const TIME_SLOTS_12H = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "01:00 PM",
  "01:30 PM",
  "02:00 PM",
  "02:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
  "05:30 PM",
  "06:00 PM",
  "06:30 PM",
];

export default function Appointments() {
  const { user } = useAuth();
  const { appointments, clinics, updateAppointment, deleteAppointment } =
    useData();
  const { t, lang } = useLanguage();
  const { confirmAction } = useConfirm();

  const isClinicAdminOnly = user?.role === "doctor" && Boolean(user?.isAdmin);

  // العيادات والمواعيد ضمن نطاق صلاحيات المستخدم
  const visibleClinics = useMemo(() => {
    if (!isClinicAdminOnly) return clinics;
    return clinics.filter(
      (c) =>
        c.ownerUsername === user?.username ||
        (c.doctors || []).some((d) => d.username === user?.username),
    );
  }, [clinics, isClinicAdminOnly, user]);

  const visibleAppointments = useMemo(() => {
    if (!isClinicAdminOnly) return appointments;
    const myClinicIds = new Set(visibleClinics.map((c) => String(c.id)));
    return appointments.filter(
      (app) =>
        myClinicIds.has(String(app.clinicId)) ||
        app.doctorUsername === user?.username,
    );
  }, [appointments, visibleClinics, isClinicAdminOnly, user]);

  const [editingApp, setEditingApp] = useState(null);
  const [editForm, setEditForm] = useState({
    clinicId: "",
    date: "",
    time: "",
    status: "Pending",
    notes: "",
  });

  const upcomingDates = useMemo(() => {
    const days = [];
    for (let i = 0; i < 30; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      days.push(d.toISOString().split("T")[0]);
    }
    return days;
  }, []);

  const statusColor = {
    Pending: "warning",
    Completed: "success",
    Cancelled: "error",
  };

  const handleOpenEdit = (app) => {
    setEditingApp(app);
    setEditForm({
      clinicId: app.clinicId || visibleClinics[0]?.id || "",
      date: app.date,
      time: app.time,
      status: app.status,
      notes: app.notes || "",
    });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingApp) return;

    const chosenClinic = visibleClinics.find(
      (c) => String(c.id) === String(editForm.clinicId),
    );
    confirmAction({
      type: "edit",
      onConfirm: () => {
        const res = updateAppointment(editingApp.id, {
          clinicId: chosenClinic ? chosenClinic.id : editingApp.clinicId,
          clinicType: chosenClinic ? chosenClinic.type : editingApp.clinicType,
          clinicName: chosenClinic ? chosenClinic.name : editingApp.clinicName,
          doctorName: chosenClinic
            ? chosenClinic.doctorName
            : editingApp.doctorName,
          doctorUsername: chosenClinic
            ? chosenClinic.doctorUsername
            : editingApp.doctorUsername,
          date: editForm.date,
          time: editForm.time,
          status: editForm.status,
          notes: editForm.notes,
        });

        if (res && !res.success) {
          alert(
            "هذا التوقيت محجوز مسبقاً في نفس العيادة / This time slot is already booked.",
          );
          return;
        }
        setEditingApp(null);
      },
    });
  };

  const availableDates = useMemo(() => {
    if (editForm.date && !upcomingDates.includes(editForm.date)) {
      return [editForm.date, ...upcomingDates];
    }
    return upcomingDates;
  }, [editForm.date, upcomingDates]);

  const availableTimes = useMemo(() => {
    if (editForm.time && !TIME_SLOTS_12H.includes(editForm.time)) {
      return [editForm.time, ...TIME_SLOTS_12H];
    }
    return TIME_SLOTS_12H;
  }, [editForm.time]);

  return (
    <Box>
      <Typography
        variant="h5"
        gutterBottom
        sx={{ fontSize: { xs: "1.25rem", sm: "1.5rem" } }}
      >
        {isClinicAdminOnly
          ? lang === "ar"
            ? "مواعيد عياداتي"
            : "My Clinics Appointments"
          : t("allAppointments")}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5 }}>
        {t("allAppointmentsSub")}
      </Typography>

      <TableContainer component={Paper} sx={{ overflowX: "auto" }}>
        <Table sx={{ minWidth: 760 }}>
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
              <TableCell sx={{ whiteSpace: "nowrap" }}>{t("doctor")}</TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {t("dateAndTime")}
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>{t("status")}</TableCell>
              <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                {t("actions")}
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {visibleAppointments.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  align="center"
                  sx={{ py: 4, color: "text.secondary" }}
                >
                  {t("noAppointmentsYet")}
                </TableCell>
              </TableRow>
            ) : (
              visibleAppointments.map((app) => (
                <TableRow key={app.id} hover>
                  <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap" }}>
                    {app.patientName}
                  </TableCell>
                  <TableCell sx={{ whiteSpace: "nowrap" }}>
                    {app.clinicType}
                  </TableCell>
                  <TableCell sx={{ whiteSpace: "nowrap" }}>
                    {app.clinicName}
                  </TableCell>
                  <TableCell sx={{ whiteSpace: "nowrap" }}>
                    {app.doctorName}
                  </TableCell>
                  <TableCell dir="ltr" sx={{ whiteSpace: "nowrap" }}>
                    {app.date} • {app.time}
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
                        color="primary"
                        startIcon={<EditOutlinedIcon />}
                        onClick={() => handleOpenEdit(app)}
                      >
                        {t("edit")}
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        color="error"
                        startIcon={<DeleteOutlineIcon />}
                        onClick={() =>
                          confirmAction({
                            type: "delete",
                            onConfirm: () => deleteAppointment(app.id),
                          })
                        }
                      >
                        {t("delete")}
                      </Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Edit Appointment Dialog */}
      <Dialog
        open={Boolean(editingApp)}
        onClose={() => setEditingApp(null)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          {t("editAppointment")} — {editingApp?.patientName}
        </DialogTitle>
        <form onSubmit={handleSaveEdit}>
          <DialogContent>
            <Stack spacing={2.5} sx={{ mt: 1 }}>
              <TextField
                select
                label={t("clinicName")}
                value={editForm.clinicId}
                onChange={(e) =>
                  setEditForm({ ...editForm, clinicId: e.target.value })
                }
                fullWidth
              >
                {visibleClinics.map((c) => (
                  <MenuItem key={c.id} value={c.id}>
                    {c.name} — {c.type} ({c.doctorName})
                  </MenuItem>
                ))}
              </TextField>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                  gap: 2,
                }}
              >
                <TextField
                  select
                  label={t("date")}
                  value={editForm.date}
                  onChange={(e) =>
                    setEditForm({ ...editForm, date: e.target.value })
                  }
                  fullWidth
                  required
                >
                  {availableDates.map((d) => (
                    <MenuItem key={d} value={d} dir="ltr">
                      {d}
                    </MenuItem>
                  ))}
                </TextField>

                <TextField
                  select
                  label={t("time")}
                  value={editForm.time}
                  onChange={(e) =>
                    setEditForm({ ...editForm, time: e.target.value })
                  }
                  fullWidth
                  required
                >
                  {availableTimes.map((slot) => (
                    <MenuItem key={slot} value={slot} dir="ltr">
                      {slot}
                    </MenuItem>
                  ))}
                </TextField>
              </Box>

              <TextField
                select
                label={t("status")}
                value={editForm.status}
                onChange={(e) =>
                  setEditForm({ ...editForm, status: e.target.value })
                }
                fullWidth
              >
                <MenuItem value="Pending">{t("Pending")}</MenuItem>
                <MenuItem value="Completed">{t("Completed")}</MenuItem>
                <MenuItem value="Cancelled">{t("Cancelled")}</MenuItem>
              </TextField>

              <TextField
                label={t("notes")}
                multiline
                rows={2}
                value={editForm.notes}
                onChange={(e) =>
                  setEditForm({ ...editForm, notes: e.target.value })
                }
                fullWidth
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button onClick={() => setEditingApp(null)} color="inherit">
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
