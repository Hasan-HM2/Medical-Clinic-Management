import React, { useMemo } from "react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { useLanguage } from "../context/LanguageContext";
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
} from "@mui/material";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import PeopleIcon from "@mui/icons-material/People";
import EventNoteIcon from "@mui/icons-material/EventNote";
import PendingActionsIcon from "@mui/icons-material/PendingActions";

export default function Dashboard() {
  const { user } = useAuth();
  const { clinics, patients, appointments } = useData();
  const { t, lang } = useLanguage();

  const isClinicAdminOnly = user?.role === "doctor" && Boolean(user?.isAdmin);

  const scopedClinics = useMemo(() => {
    if (!isClinicAdminOnly) return clinics;
    return clinics.filter(
      (c) =>
        c.ownerUsername === user?.username ||
        (c.doctors || []).some((d) => d.username === user?.username),
    );
  }, [clinics, isClinicAdminOnly, user]);

  const scopedAppointments = useMemo(() => {
    if (!isClinicAdminOnly) return appointments;
    const myClinicIds = new Set(scopedClinics.map((c) => String(c.id)));
    return appointments.filter(
      (app) =>
        myClinicIds.has(String(app.clinicId)) ||
        app.doctorUsername === user?.username,
    );
  }, [appointments, scopedClinics, isClinicAdminOnly, user]);

  const scopedPatientsCount = useMemo(() => {
    if (!isClinicAdminOnly) return patients.length;
    const uniquePatientUsernames = new Set(
      scopedAppointments.map((a) => a.patientUsername).filter(Boolean),
    );
    return uniquePatientUsernames.size;
  }, [patients, scopedAppointments, isClinicAdminOnly]);

  const pendingCount = scopedAppointments.filter(
    (a) => a.status === "Pending",
  ).length;

  const stats = [
    {
      title: isClinicAdminOnly
        ? lang === "ar"
          ? "عياداتي"
          : "My Clinics"
        : t("totalClinics"),
      value: scopedClinics.length,
      icon: <LocalHospitalIcon />,
      color: "#0284C7",
      bg: "#E0F2FE",
    },
    {
      title: isClinicAdminOnly
        ? lang === "ar"
          ? "مرضى عياداتي"
          : "My Clinics Patients"
        : t("registeredPatients"),
      value: scopedPatientsCount,
      icon: <PeopleIcon />,
      color: "#0D9488",
      bg: "#CCFBF1",
    },
    {
      title: t("totalAppointments"),
      value: scopedAppointments.length,
      icon: <EventNoteIcon />,
      color: "#6366F1",
      bg: "#E0E7FF",
    },
    {
      title: t("pendingRequests"),
      value: pendingCount,
      icon: <PendingActionsIcon />,
      color: "#D97706",
      bg: "#FEF3C7",
    },
  ];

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
        {isClinicAdminOnly
          ? lang === "ar"
            ? "ملخص إدارة عياداتي"
            : "My Clinics Overview"
          : t("adminOverview")}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {t("adminOverviewSub")}
      </Typography>

      {/* KPI Cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            lg: "repeat(4, 1fr)",
          },
          gap: { xs: 2, sm: 3 },
          mb: 4,
        }}
      >
        {stats.map((stat, idx) => (
          <Paper
            key={idx}
            sx={{
              p: { xs: 2.2, sm: 3 },
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box>
              <Typography
                variant="body2"
                color="text.secondary"
                fontWeight={600}
              >
                {stat.title}
              </Typography>
              <Typography
                variant="h4"
                sx={{ mt: 0.5, fontSize: { xs: "1.75rem", sm: "2.125rem" } }}
              >
                {stat.value}
              </Typography>
            </Box>
            <Box
              sx={{
                width: { xs: 44, sm: 52 },
                height: { xs: 44, sm: 52 },
                borderRadius: 3,
                bgcolor: stat.bg,
                color: stat.color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {stat.icon}
            </Box>
          </Paper>
        ))}
      </Box>

      {/* Recent Appointments */}
      <Typography variant="h6" sx={{ mb: 2 }}>
        {t("recentAppointments")}
      </Typography>
      <TableContainer component={Paper} sx={{ overflowX: "auto" }}>
        <Table sx={{ minWidth: 650 }}>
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
              <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                {t("status")}
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {scopedAppointments.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  align="center"
                  sx={{ py: 4, color: "text.secondary" }}
                >
                  {t("noAppointmentsYet")}
                </TableCell>
              </TableRow>
            ) : (
              scopedAppointments
                .slice(-5)
                .reverse()
                .map((app) => (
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
