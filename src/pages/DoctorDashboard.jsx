import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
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
  Button,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import EditNoteIcon from "@mui/icons-material/EditNote";
import FolderSharedOutlinedIcon from "@mui/icons-material/FolderSharedOutlined";

export default function DoctorDashboard() {
  const { user } = useAuth();
  const { appointments, updateAppointmentStatus } = useData();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [noteDialogOpen, setNoteDialogOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);
  const [noteText, setNoteText] = useState("");

  const doctorAppointments = useMemo(() => {
    return appointments.filter((a) => a.doctorUsername === user?.username);
  }, [appointments, user]);

  const openNoteModal = (app) => {
    setSelectedApp(app);
    setNoteText(app.notes || "");
    setNoteDialogOpen(true);
  };

  const handleSaveNote = (e) => {
    e.preventDefault();
    if (!selectedApp) return;
    updateAppointmentStatus(selectedApp.id, selectedApp.status, noteText);
    setNoteDialogOpen(false);
    setSelectedApp(null);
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
        {t("doctorWorkspace")}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5 }}>
        {t("doctorWorkspaceSub")}
      </Typography>

      <TableContainer component={Paper} sx={{ overflowX: "auto" }}>
        <Table sx={{ minWidth: 920 }}>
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
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {t("dateAndTime")}
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>{t("notes")}</TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>{t("status")}</TableCell>
              <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                {t("actions")}
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {doctorAppointments.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  align="center"
                  sx={{ py: 4, color: "text.secondary" }}
                >
                  {t("noDoctorAppointments")}
                </TableCell>
              </TableRow>
            ) : (
              doctorAppointments.map((app) => (
                <TableRow key={app.id} hover>
                  <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap" }}>
                    <Button
                      variant="text"
                      size="small"
                      onClick={() =>
                        navigate(`/doctor/patient/${app.patientUsername}`)
                      }
                      sx={{
                        fontWeight: 700,
                        p: 0,
                        minWidth: "auto",
                        textDecoration: "underline",
                      }}
                    >
                      {app.patientName}
                    </Button>
                  </TableCell>
                  <TableCell sx={{ whiteSpace: "nowrap" }}>
                    {app.clinicType}
                  </TableCell>
                  <TableCell sx={{ whiteSpace: "nowrap" }}>
                    {app.clinicName}
                  </TableCell>
                  <TableCell dir="ltr" sx={{ whiteSpace: "nowrap" }}>
                    {app.date} • {app.time}
                  </TableCell>
                  <TableCell sx={{ maxWidth: 200 }}>
                    {app.notes || "—"}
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
                        color="info"
                        startIcon={<FolderSharedOutlinedIcon />}
                        onClick={() =>
                          navigate(`/doctor/patient/${app.patientUsername}`)
                        }
                      >
                        {t("viewMedicalFile")}
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        color="success"
                        startIcon={<CheckCircleOutlineIcon />}
                        onClick={() =>
                          updateAppointmentStatus(app.id, "Completed")
                        }
                      >
                        {t("complete")}
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        color="error"
                        startIcon={<CancelOutlinedIcon />}
                        onClick={() =>
                          updateAppointmentStatus(app.id, "Cancelled")
                        }
                      >
                        {t("cancel")}
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        color="primary"
                        startIcon={<EditNoteIcon />}
                        onClick={() => openNoteModal(app)}
                      >
                        {t("note")}
                      </Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog
        open={noteDialogOpen}
        onClose={() => setNoteDialogOpen(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>
          {t("clinicalNoteTitle")} — {selectedApp?.patientName}
        </DialogTitle>
        <form onSubmit={handleSaveNote}>
          <DialogContent>
            <TextField
              label={t("medicalNotesLabel")}
              multiline
              rows={3}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              fullWidth
              sx={{ mt: 1 }}
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setNoteDialogOpen(false)} color="inherit">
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
