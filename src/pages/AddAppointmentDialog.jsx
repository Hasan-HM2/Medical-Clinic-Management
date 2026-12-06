import React, { useState, useMemo } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import MenuItem from "@mui/material/MenuItem";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

const doctorsList = ["Dr. Samer", "Dr. Leila", "Dr. Amjad"];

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

export default function AddAppointmentDialog({ open, handleClose, onSave }) {
  const upcomingDates = useMemo(() => {
    const days = [];
    for (let i = 0; i < 14; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      days.push(d.toISOString().split("T")[0]);
    }
    return days;
  }, []);

  const [patientName, setPatientName] = useState("");
  const [date, setDate] = useState(upcomingDates[0] || "");
  const [time, setTime] = useState(TIME_SLOTS_12H[0]);
  const [doctor, setDoctor] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      patientName,
      date,
      time,
      doctor,
      status: "Confirmed",
    });
    setPatientName("");
    setDate(upcomingDates[0] || "");
    setTime(TIME_SLOTS_12H[0]);
    setDoctor("");
    handleClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: { borderRadius: "12px" },
      }}
    >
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

      <Box component="form" onSubmit={handleSubmit}>
        <DialogContent
          dividers
          sx={{
            p: { xs: 2, sm: 3 },
            display: "flex",
            flexDirection: "column",
            gap: 2.5,
          }}
        >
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
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2,
            }}
          >
            <TextField
              select
              label="Appointment Date"
              required
              fullWidth
              value={date}
              onChange={(e) => setDate(e.target.value)}
            >
              {upcomingDates.map((d) => (
                <MenuItem key={d} value={d} dir="ltr">
                  {d}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              label="Appointment Time"
              required
              fullWidth
              value={time}
              onChange={(e) => setTime(e.target.value)}
            >
              {TIME_SLOTS_12H.map((slot) => (
                <MenuItem key={slot} value={slot} dir="ltr">
                  {slot}
                </MenuItem>
              ))}
            </TextField>
          </Box>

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
