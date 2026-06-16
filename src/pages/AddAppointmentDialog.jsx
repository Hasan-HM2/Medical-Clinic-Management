import React, { useState } from "react";

// مكونات MUI الأساسية للنوافذ والحقول
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import MenuItem from "@mui/material/MenuItem";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";


// الأيقونات
import CloseIcon from "@mui/icons-material/Close";

// قائمة الأطباء للتأسيس
const doctorsList = ["Dr. Samer", "Dr. Leila", "Dr. Amjad"];

export default function AddAppointmentDialog({ open, handleClose, onSave }) {
  // فصل الحالات (States) لضمان سرعة إدخال فائقة ومنع تعليق الواجهة
  const [patientName, setPatientName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [doctor, setDoctor] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // إرسال البيانات وتنسيق الوقت جمالياً قبل الحفظ
    onSave({
      patientName,
      date,
      time: formatTime(time),
      doctor,
      status: "Confirmed",
    });

    // إعادة تعيين الحقول وإغلاق النافذة
    setPatientName("");
    setDate("");
    setTime("");
    setDoctor("");
    handleClose();
  };

  // دالة تحويل الوقت من نظام 24 ساعة إلى نظام 12 ساعة (AM/PM) بشكل أنيق
  const formatTime = (timeString) => {
    if (!timeString) return "";
    const [hours, minutes] = timeString.split(":");
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? "PM" : "AM";
    const formattedHour = hour % 12 || 12;
    return `${String(formattedHour).padStart(2, "0")}:${minutes} ${ampm}`;
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: { borderRadius: "12px" }, // حواف ناعمة متناسقة مع كروت وجداول النظام
      }}
    >
      {/* رأس النافذة المنبثقة */}
      <DialogTitle
        sx={{ m: 0, p: 2, fontWeight: 700, fontSize: "18px", color: "#1e293b" }}
      >
        Book New Appointment
        <IconButton
          onClick={handleClose}
          sx={{
            position: "absolute",
            right: 12,
            top: 12,
            color: "text.secondary",
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      {/* نموذج الإدخال */}
      <Box component="form" onSubmit={handleSubmit}>
        <DialogContent
          dividers
          sx={{ p: 3, display: "flex", flexDirection: "column", gap: 3 }}
        >
          {/* حقل اسم المريض */}
          <TextField
            label="Patient Name"
            placeholder="Enter patient full name"
            required
            fullWidth
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
          />

          <Box
            sx={{
              display: "flex",
              gap: 2,
              flexDirection: { xs: "column", sm: "row" },
            }}
          >
            {/* حقل التاريخ */}
            <Box sx={{ flex: 1 }}>
              <Typography
                variant="body2"
                sx={{ mb: 1, fontWeight: 500, color: "text.secondary" }}
              >
                Appointment Date
              </Typography>
              <TextField
                type="date"
                required
                fullWidth
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </Box>

            {/* حقل الوقت */}
            <Box sx={{ flex: 1 }}>
              <Typography
                variant="body2"
                sx={{ mb: 1, fontWeight: 500, color: "text.secondary" }}
              >
                Appointment Time
              </Typography>
              <TextField
                type="time"
                required
                fullWidth
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </Box>
          </Box>

          {/* حقل اختيار الطبيب المعالج */}
          <TextField
            select
            label="Assign Doctor"
            required
            fullWidth
            value={doctor}
            onChange={(e) => setDoctor(e.target.value)}
          >
            {doctorsList.map((doc) => (
              <MenuItem key={doc} value={doc}>
                {doc}
              </MenuItem>
            ))}
          </TextField>
        </DialogContent>

        {/* أزرار التحكم السفلى */}
        <DialogActions sx={{ p: 2.5, gap: 1 }}>
          <Button
            onClick={handleClose}
            color="inherit"
            sx={{ textTransform: "none", fontWeight: 600 }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            sx={{
              backgroundColor: "#2c2fff",
              textTransform: "none",
              fontWeight: 600,
              px: 3,
              borderRadius: "8px",
              boxShadow: "0 4px 12px rgba(44, 47, 255, 0.15)",
              "&:hover": { backgroundColor: "#1e22cc" },
            }}
          >
            Confirm Booking
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
