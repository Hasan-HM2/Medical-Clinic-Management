import React, { useState } from "react";

// مكونات MUI الخاصة بالنوافذ المنبثقة والحقول
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import MenuItem from "@mui/material/MenuItem";
import IconButton from "@mui/material/IconButton";

// الأيقونات
import CloseIcon from "@mui/icons-material/Close";

export default function AddPatientDialog({ open, handleClose, onSave }) {
  // فصل الحالات لكل حقل لضمان أعلى سرعة استجابة أثناء الكتابة
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("Male");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // إرسال البيانات للمكون الأب لتحديث الجدول
    onSave({
      name,
      age: Number(age),
      gender,
      phone,
      lastVisit: new Date().toISOString().split("T")[0],
    });

    // تصفير الحقول وإغلاق المودال
    setName("");
    setAge("");
    setGender("Male");
    setPhone("");
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      {/* رأس المودال مع زر الإغلاق */}
      <DialogTitle
        sx={{ m: 0, p: 2, fontWeight: 700, fontSize: "18px", color: "#1e293b" }}
      >
        Register New Patient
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

      {/* النموذج الإدخالي */}
      <Box component="form" onSubmit={handleSubmit}>
        <DialogContent
          dividers
          sx={{ p: 3, display: "flex", flexDirection: "column", gap: 3 }}
        >
          {/* حقل الاسم الكامل */}
          <TextField
            label="Full Name"
            placeholder="e.g. Ahmad Al-Mohammad"
            required
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
            InputLabelProps={{ shrink: true }} // حماية ضد تداخل النصوص
          />

          {/* صف يحتوي على السن والجنس بجانب بعضهما بالتساوي */}
          <Box
            sx={{
              display: "flex",
              gap: 2,
              flexDirection: { xs: "column", sm: "row" },
            }}
          >
            <TextField
              label="Age"
              type="number"
              placeholder="e.g. 29"
              required
              fullWidth
              value={age}
              onChange={(e) => setAge(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />

            <TextField
              select
              label="Gender"
              fullWidth
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              InputLabelProps={{ shrink: true }}
            >
              <MenuItem value="Male">Male</MenuItem>
              <MenuItem value="Female">Female</MenuItem>
            </TextField>
          </Box>

          {/* حقل رقم الهاتف */}
          <TextField
            label="Phone Number"
            placeholder="e.g. +963 9xx xxx xxx"
            required
            fullWidth
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            InputLabelProps={{ shrink: true }}
          />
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
              "&:hover": { backgroundColor: "#1e22cc" },
            }}
          >
            Add Patient
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
