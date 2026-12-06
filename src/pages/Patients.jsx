import React, { useState } from "react";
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
import AddPatientDialog from "./AddPatientDialog";

export default function Patients() {
  const { patients, addPatient, updatePatient, deletePatient } = useData();
  const { t, lang } = useLanguage();
  const { confirmAction, showToast } = useConfirm();

  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    age: "",
    phone: "",
    gender: "Male",
  });

  const handleAddPatient = (newPatient) => {
    addPatient(newPatient);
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
            {t("patientsDirectory")}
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
        <Table sx={{ minWidth: 620 }}>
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
              <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                {t("gender")}
              </TableCell>
              <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                {t("actions")}
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {patients.map((patient) => (
              <TableRow key={patient.id} hover>
                <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap" }}>
                  {patient.name}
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
                <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                  <Chip
                    label={patient.gender === "Male" ? t("male") : t("female")}
                    size="small"
                    color={patient.gender === "Male" ? "primary" : "secondary"}
                    variant="outlined"
                  />
                </TableCell>
                <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                  <Stack direction="row" spacing={1} justifyContent="flex-end">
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
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add Patient Dialog */}
      <AddPatientDialog
        open={openAddDialog}
        onClose={() => setOpenAddDialog(false)}
        onAdd={handleAddPatient}
      />

      {/* Edit Patient Dialog */}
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
