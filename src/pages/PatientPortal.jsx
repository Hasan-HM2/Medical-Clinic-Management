import React, { useState, useMemo, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useData, CLINIC_TYPES } from "../context/DataContext";
import { useLanguage } from "../context/LanguageContext";
import {
  Box,
  Typography,
  Paper,
  TextField,
  MenuItem,
  Button,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Alert,
} from "@mui/material";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";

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

export default function PatientPortal() {
  const { user } = useAuth();
  const { clinics, appointments, addAppointment } = useData();
  const { t } = useLanguage();

  const defaultType = useMemo(() => {
    const firstAvailable = CLINIC_TYPES.find((type) =>
      clinics.some((c) => c.type === type),
    );
    return firstAvailable || CLINIC_TYPES[0];
  }, [clinics]);

  const upcomingDates = useMemo(() => {
    const days = [];
    for (let i = 0; i < 14; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      days.push(d.toISOString().split("T")[0]);
    }
    return days;
  }, []);

  const [clinicType, setClinicType] = useState(defaultType);
  const [selectedClinicId, setSelectedClinicId] = useState("");
  const [date, setDate] = useState(upcomingDates[0] || "");
  const [time, setTime] = useState(TIME_SLOTS_12H[0]);
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    setClinicType(defaultType);
  }, [defaultType]);

  const filteredClinics = useMemo(() => {
    return clinics.filter((c) => c.type === clinicType);
  }, [clinics, clinicType]);

  useEffect(() => {
    if (filteredClinics.length > 0) {
      setSelectedClinicId(filteredClinics[0].id);
    } else {
      setSelectedClinicId("");
    }
  }, [filteredClinics]);

  const myAppointments = useMemo(() => {
    return appointments.filter((a) => a.patientUsername === user?.username);
  }, [appointments, user]);

  const handleTypeChange = (newType) => {
    setClinicType(newType);
  };

  const handleBook = (e) => {
    e.preventDefault();
    const chosenClinic = clinics.find((c) => c.id === Number(selectedClinicId));
    if (!chosenClinic || !date || !time) return;

    addAppointment({
      patientName: user.name,
      patientUsername: user.username,
      clinicId: chosenClinic.id,
      clinicType: chosenClinic.type,
      clinicName: chosenClinic.name,
      doctorName: chosenClinic.doctorName,
      doctorUsername: chosenClinic.doctorUsername,
      date,
      time,
    });

    setSuccessMsg(t("bookingSuccess"));
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  const statusColor = {
    Pending: "warning",
    Completed: "success",
    Cancelled: "error",
  };

  return (
    <Box>
      <Typography
        variant="h5"
        gutterBottom
        sx={{ fontSize: { xs: "1.25rem", sm: "1.5rem" } }}
      >
        {t("patientPortalTitle")}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5 }}>
        {t("patientPortalSub")}
      </Typography>

      <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2.5 }}>
          {t("bookNewAppointment")}
        </Typography>

        {successMsg && (
          <Alert severity="success" sx={{ mb: 2.5 }}>
            {successMsg}
          </Alert>
        )}

        <form onSubmit={handleBook}>
          <Stack spacing={2.5}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                gap: 2.5,
              }}
            >
              <TextField
                select
                label={t("stepClinicType")}
                value={clinicType}
                onChange={(e) => handleTypeChange(e.target.value)}
                fullWidth
                required
              >
                {CLINIC_TYPES.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                label={t("stepClinicName")}
                value={selectedClinicId}
                onChange={(e) => setSelectedClinicId(e.target.value)}
                fullWidth
                required
                disabled={filteredClinics.length === 0}
                helperText={
                  filteredClinics.length === 0
                    ? t("noClinicsInType")
                    : t("chooseClinicHelper")
                }
              >
                {filteredClinics.map((clinic) => (
                  <MenuItem key={clinic.id} value={clinic.id}>
                    {clinic.name} — ({clinic.doctorName})
                  </MenuItem>
                ))}
              </TextField>
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr auto" },
                gap: 2.5,
                alignItems: "start",
              }}
            >
              <TextField
                select
                label={t("date")}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                fullWidth
                required
              >
                {upcomingDates.map((d) => (
                  <MenuItem key={d} value={d} dir="ltr">
                    {d}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                label={t("time")}
                value={time}
                onChange={(e) => setTime(e.target.value)}
                fullWidth
                required
              >
                {TIME_SLOTS_12H.map((slot) => (
                  <MenuItem key={slot} value={slot} dir="ltr">
                    {slot}
                  </MenuItem>
                ))}
              </TextField>

              <Button
                type="submit"
                variant="contained"
                size="large"
                startIcon={<EventAvailableIcon />}
                disabled={!selectedClinicId || !date || !time}
                fullWidth
                sx={{ height: 53, px: 3 }}
              >
                {t("confirmBooking")}
              </Button>
            </Box>
          </Stack>
        </form>
      </Paper>

      <Typography variant="h6" sx={{ mb: 2 }}>
        {t("myAppointments")}
      </Typography>

      <TableContainer component={Paper} sx={{ overflowX: "auto" }}>
        <Table sx={{ minWidth: 680 }}>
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
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {t("doctorNotes")}
              </TableCell>
              <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                {t("status")}
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {myAppointments.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  align="center"
                  sx={{ py: 4, color: "text.secondary" }}
                >
                  {t("noPatientAppointments")}
                </TableCell>
              </TableRow>
            ) : (
              myAppointments.map((app) => (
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
                  <TableCell sx={{ maxWidth: 200 }}>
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
    </Box>
  );
}
