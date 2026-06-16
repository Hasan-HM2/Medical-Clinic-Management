import React, { useState } from "react";

import AddAppointmentDialog from "./AddAppointmentDialog";

// مكونات MUI الأساسية
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";

// الأيقونات
import AddIcon from "@mui/icons-material/Add";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

// بيانات وهمية للمواعيد مرتبطة منطقياً بأسماء المرضى والأطباء
const initialAppointments = [
  {
    id: 1,
    patientName: "Ali Ahmed",
    date: "2026-06-18",
    time: "10:30 AM",
    doctor: "Dr. Samer",
    status: "Confirmed",
  },
  {
    id: 2,
    patientName: "Sara Mohammad",
    date: "2026-06-18",
    time: "11:15 AM",
    doctor: "Dr. Leila",
    status: "Pending",
  },
  {
    id: 3,
    patientName: "Hassan Mahmoud",
    date: "2026-06-19",
    time: "01:00 PM",
    doctor: "Dr. Samer",
    status: "Completed",
  },
];

export default function Appointments() {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [dialogOpen, setDialogOpen] = useState(false);

  // دالة مساعدة لتحديد لون الـ Chip بناءً على حالة الموعد لمنع تداخل التصميم
  const getStatusColor = (status) => {
    switch (status) {
      case "Confirmed":
        return { bgcolor: "rgba(16, 185, 129, 0.1)", color: "#10b981" }; // أخضر
      case "Pending":
        return { bgcolor: "rgba(245, 158, 11, 0.1)", color: "#f59e0b" }; // برتقالي
      case "Completed":
        return { bgcolor: "rgba(59, 130, 246, 0.1)", color: "#3b82f6" }; // أزرق
      default:
        return { bgcolor: "#f3f4f6", color: "#6b7280" };
    }
  };

  // دالة استقبال الموعد الجديد وحفظه (سنربطها بالمودال في الخطوة القادمة)
  const handleAddAppointment = (newApp) => {
    setAppointments((prev) => [{ id: Date.now(), ...newApp }, ...prev]);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {/* شريط الأدوات العلوي لصفحة المواعيد */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700, color: "#1e293b" }}>
          Upcoming Appointments
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setDialogOpen(true)} // فتح المودال عند الضغط
          sx={{
            backgroundColor: "#2c2fff",
            borderRadius: "8px",
            textTransform: "none",
            fontWeight: 600,
            px: 3,
            "&:hover": { backgroundColor: "#1e22cc" },
          }}
        >
          Book Appointment
        </Button>
      </Box>

      {/* جدول عرض المواعيد النظيف */}
      <TableContainer
        component={Paper}
        sx={{
          borderRadius: "12px",
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.05)",
          border: "1px solid #eef2f6",
        }}
      >
        <Table sx={{ minWidth: 650 }}>
          <TableHead sx={{ backgroundColor: "#f8fafc" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600, color: "#475569" }}>
                Patient Name
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#475569" }}>
                Date
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#475569" }}>
                Time
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#475569" }}>
                Assigned Doctor
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#475569" }}>
                Status
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {appointments.map((app) => (
              <TableRow
                key={app.id}
                sx={{
                  "&:last-child td, &:last-child th": { border: 0 },
                  "&:hover": { backgroundColor: "#fdfdfd" },
                }}
              >
                {/* اسم المريض */}
                <TableCell sx={{ fontWeight: 500, color: "#1e293b" }}>
                  {app.patientName}
                </TableCell>

                {/* التاريخ مع أيقونة صغيرة لتنظيم الرؤية */}
                <TableCell>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "#334155",
                    }}
                  >
                    <CalendarMonthIcon
                      sx={{ fontSize: 18, color: "text.secondary" }}
                    />
                    {app.date}
                  </Box>
                </TableCell>

                {/* الوقت مع أيقونة الساعة */}
                <TableCell>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "#334155",
                    }}
                  >
                    <AccessTimeIcon
                      sx={{ fontSize: 18, color: "text.secondary" }}
                    />
                    {app.time}
                  </Box>
                </TableCell>

                {/* الطبيب المعالج */}
                <TableCell sx={{ color: "#334155" }}>{app.doctor}</TableCell>

                {/* حالة الموعد معروضة داخل Chip ملونة مرنة بصرياً */}
                <TableCell>
                  <Chip
                    label={app.status}
                    size="small"
                    sx={{
                      fontWeight: 600,
                      fontSize: "12px",
                      ...getStatusColor(app.status),
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <AddAppointmentDialog
          open={dialogOpen}
          handleClose={() => setDialogOpen(false)}
          onSave={handleAddAppointment}
        />
      </Box>
    </Box>
  );
}
