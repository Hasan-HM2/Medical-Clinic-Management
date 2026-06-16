import React, { useState } from "react";

// المكونات والأيقونات (نفس الـ imports السابقة)
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Avatar from "@mui/material/Avatar";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";

// استدعاء المودال الجديد
import AddPatientDialog from "./AddPatientDialog";

const initialPatients = [
  {
    id: 1,
    name: "Ali Ahmed",
    age: 34,
    gender: "Male",
    phone: "+963 911 111 111",
    lastVisit: "2026-06-10",
  },
  {
    id: 2,
    name: "Sara Mohammad",
    age: 28,
    gender: "Female",
    phone: "+963 922 222 222",
    lastVisit: "2026-06-14",
  },
  {
    id: 3,
    name: "Hassan Mahmoud",
    age: 45,
    gender: "Male",
    phone: "+963 933 333 333",
    lastVisit: "2026-05-29",
  },
];

export default function Patients() {
  const [patients, setPatients] = useState(initialPatients); // حولناها لـ state قابل للتحديث
  const [searchQuery, setSearchQuery] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false); // حالة فتح وإغلاق المودال

  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // دالة استقبال المريض الجديد وإضافته لـ القائمة
  const handleAddPatient = (newPatient) => {
    setPatients((prev) => [
      { id: Date.now(), ...newPatient }, // توليد معرف فريد مؤقت
      ...prev, // إضافة المريض الجديد في أعلى الجدول
    ]);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {/* شريط الأدوات العلوي */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <TextField
          placeholder="Search patients by name..."
          variant="outlined"
          size="small"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{
            width: { xs: "100%", sm: 300 },
            backgroundColor: "#fff",
            borderRadius: "8px",
            "& .MuiOutlinedInput-root": { borderRadius: "8px" },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "text.secondary", fontSize: 20 }} />
              </InputAdornment>
            ),
          }}
        />

        {/* زر فتح المودال */}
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
          Add New Patient
        </Button>
      </Box>

      {/* جدول عرض البيانات */}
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
                Age
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#475569" }}>
                Gender
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#475569" }}>
                Phone Number
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#475569" }}>
                Last Visit
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredPatients.length > 0 ? (
              filteredPatients.map((patient) => (
                <TableRow
                  key={patient.id}
                  sx={{
                    "&:last-child td, &:last-child th": { border: 0 },
                    "&:hover": { backgroundColor: "#fdfdfd" },
                  }}
                >
                  <TableCell>
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: 1.5 }}
                    >
                      <Avatar
                        sx={{
                          width: 32,
                          height: 32,
                          bgcolor: "rgba(44, 47, 255, 0.1)",
                          color: "#2c2fff",
                        }}
                      >
                        <PersonIcon sx={{ fontSize: 18 }} />
                      </Avatar>
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 500, color: "#1e293b" }}
                      >
                        {patient.name}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ color: "#334155" }}>{patient.age}</TableCell>
                  <TableCell sx={{ color: "#334155" }}>
                    {patient.gender}
                  </TableCell>
                  <TableCell sx={{ color: "#334155" }}>
                    {patient.phone}
                  </TableCell>
                  <TableCell sx={{ color: "#334155" }}>
                    {patient.lastVisit}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={5}
                  align="center"
                  sx={{ py: 4, color: "text.secondary" }}
                >
                  No patients found matching your search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* استدعاء المودال وتمرير الخصائص البرمجية له */}
      <AddPatientDialog
        open={dialogOpen}
        handleClose={() => setDialogOpen(false)}
        onSave={handleAddPatient}
      />
    </Box>
  );
}
