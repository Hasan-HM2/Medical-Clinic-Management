import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { useLanguage } from "../context/LanguageContext";
import { useConfirm } from "../context/ConfirmContext";
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import FolderSharedOutlinedIcon from "@mui/icons-material/FolderSharedOutlined";
import AddPatientDialog from "./AddPatientDialog";

export default function Patients() {
  const { user } = useAuth();
  const {
    patients,
    clinics,
    appointments,
    medicalRecords,
    addPatient,
    updatePatient,
    deletePatient,
  } = useData();
  const { t, lang } = useLanguage();
  const { confirmAction, showToast } = useConfirm();
  const navigate = useNavigate();

  const isClinicAdminOnly = user?.role === "doctor" && Boolean(user?.isAdmin);

  // عزل المرضى: الآدمن العام يرى الجميع، والطبيب المدير يرى مرضى عياداته ومن أضافهم بنفسه
  const visiblePatients = useMemo(() => {
    if (!isClinicAdminOnly) return patients;

    const myClinicIds = new Set(
      clinics
        .filter(
          (c) =>
            c.ownerUsername === user?.username ||
            (c.doctors || []).some((d) => d.username === user?.username),
        )
        .map((c) => String(c.id)),
    );

    const allowedUsernames = new Set();

    appointments.forEach((app) => {
      if (
        myClinicIds.has(String(app.clinicId)) ||
        app.doctorUsername === user?.username
      ) {
        if (app.patientUsername) allowedUsernames.add(app.patientUsername);
      }
    });

    medicalRecords.forEach((rec) => {
      if (rec.doctorUsername === user?.username && rec.patientUsername) {
        allowedUsernames.add(rec.patientUsername);
      }
    });

    return patients.filter(
      (p) => allowedUsernames.has(p.username) || p.addedBy === user?.username,
    );
  }, [
    patients,
    clinics,
    appointments,
    medicalRecords,
    isClinicAdminOnly,
    user,
  ]);

  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    age: "",
    phone: "",
    gender: "Male",
    city: "",
    address: "",
  });

  const handleAddPatient = (newPatient) => {
    addPatient({
      ...newPatient,
      addedBy: user?.username || "",
    });
    setOpenAddDialog(false);
    showToast(
      lang === "ar" ? "تمت إضافة المريض بنجاح" : "Patient added successfully",
      "success",
    );
  };

  const handleOpenEdit = (patient) => {
    setEditingPatient(patient);
    setEditForm({
      name: patient.name,
      age: patient.age,
      phone: patient.phone,
      gender: patient.gender,
      city: patient.city || "",
      address: patient.address || "",
    });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingPatient) return;
    confirmAction({
      type: "edit",
      onConfirm: () => {
        updatePatient(editingPatient.id, editForm);
        setEditingPatient(null);
      },
    });
  };

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "stretch", sm: "center" },
          gap: 2,
          mb: 4,
        }}
      >
        <Box>
          <Typography
            variant="h5"
            sx={{ fontSize: { xs: "1.25rem", sm: "1.5rem" } }}
          >
            {isClinicAdminOnly
              ? lang === "ar"
                ? "مرضى عياداتي"
                : "My Clinics Patients"
              : t("patientsDirectory")}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {t("patientsDirectorySub")}
          </Typography>
        </Box>
        <Button
          color="primary"
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenAddDialog(true)}
          sx={{ alignSelf: { xs: "flex-start", sm: "auto" } }}
        >
          {t("addNewPatient")}
        </Button>
      </Box>

      <TableContainer component={Paper} sx={{ overflowX: "auto" }}>
        <Table sx={{ minWidth: 860 }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {t("fullName")}
              </TableCell>
              <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                {t("age")}
              </TableCell>
              <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                {t("phone")}
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {t("address")}
              </TableCell>
              <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                {t("gender")}
              </TableCell>
              <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                {t("actions")}
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {visiblePatients.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  align="center"
                  sx={{ py: 4, color: "text.secondary" }}
                >
                  {lang === "ar"
                    ? "لا يوجد مرضى مسجلون ضمن عياداتك حتى الآن"
                    : "No patients registered in your clinics yet"}
                </TableCell>
              </TableRow>
            ) : (
              visiblePatients.map((patient) => {
                const fullAddr = [patient.city, patient.address]
                  .filter(Boolean)
                  .join(" — ");
                return (
                  <TableRow key={patient.id} hover>
                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap" }}>
                      <Button
                        variant="text"
                        size="small"
                        onClick={() =>
                          navigate(`/doctor/patient/${patient.username}`)
                        }
                        sx={{
                          fontWeight: 700,
                          p: 0,
                          minWidth: "auto",
                          textDecoration: "underline",
                        }}
                      >
                        {patient.name}
                      </Button>
                    </TableCell>
                    <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                      {patient.age}
                    </TableCell>
                    <TableCell
                      align="right"
                      dir="ltr"
                      sx={{ whiteSpace: "nowrap" }}
                    >
                      {patient.phone}
                    </TableCell>
                    <TableCell sx={{ maxWidth: 220 }}>
                      {fullAddr || "—"}
                    </TableCell>
                    <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                      <Chip
                        label={
                          patient.gender === "Male" ? t("male") : t("female")
                        }
                        size="small"
                        color={
                          patient.gender === "Male" ? "primary" : "secondary"
                        }
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                      <Stack
                        direction="row"
                        spacing={1}
                        justifyContent="flex-end"
                      >
                        <Button
                          variant="outlined"
                          color="info"
                          size="small"
                          startIcon={<FolderSharedOutlinedIcon />}
                          onClick={() =>
                            navigate(`/doctor/patient/${patient.username}`)
                          }
                        >
                          {t("viewMedicalFile")}
                        </Button>
                        <Button
                          variant="outlined"
                          color="primary"
                          size="small"
                          startIcon={<EditOutlinedIcon />}
                          onClick={() => handleOpenEdit(patient)}
                        >
                          {t("edit")}
                        </Button>
                        <Button
                          variant="outlined"
                          color="error"
                          size="small"
                          startIcon={<DeleteOutlineIcon />}
                          onClick={() =>
                            confirmAction({
                              type: "delete",
                              onConfirm: () => deletePatient(patient.id),
                            })
                          }
                        >
                          {t("delete")}
                        </Button>
                      </Stack>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <AddPatientDialog
        open={openAddDialog}
        onClose={() => setOpenAddDialog(false)}
        onAdd={handleAddPatient}
      />

      <Dialog
        open={Boolean(editingPatient)}
        onClose={() => setEditingPatient(null)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>{t("editPatient")}</DialogTitle>
        <form onSubmit={handleSaveEdit}>
          <DialogContent>
            <Stack spacing={2.5} sx={{ mt: 1 }}>
              <TextField
                label={t("fullName")}
                value={editForm.name}
                onChange={(e) =>
                  setEditForm({ ...editForm, name: e.target.value })
                }
                fullWidth
                required
              />
              <TextField
                label={t("age")}
                type="number"
                value={editForm.age}
                onChange={(e) =>
                  setEditForm({ ...editForm, age: e.target.value })
                }
                fullWidth
                required
              />
              <TextField
                label={t("phone")}
                value={editForm.phone}
                onChange={(e) =>
                  setEditForm({ ...editForm, phone: e.target.value })
                }
                fullWidth
                required
              />
              <TextField
                select
                label={t("gender")}
                value={editForm.gender}
                onChange={(e) =>
                  setEditForm({ ...editForm, gender: e.target.value })
                }
                fullWidth
              >
                <MenuItem value="Male">{t("male")}</MenuItem>
                <MenuItem value="Female">{t("female")}</MenuItem>
              </TextField>
              <TextField
                label={t("city")}
                value={editForm.city}
                onChange={(e) =>
                  setEditForm({ ...editForm, city: e.target.value })
                }
                fullWidth
              />
              <TextField
                label={t("address")}
                value={editForm.address}
                onChange={(e) =>
                  setEditForm({ ...editForm, address: e.target.value })
                }
                fullWidth
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button onClick={() => setEditingPatient(null)} color="inherit">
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
