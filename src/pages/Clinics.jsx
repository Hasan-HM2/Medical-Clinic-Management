import React, { useState, useMemo } from "react";
import { useData, CLINIC_TYPES } from "../context/DataContext";
import { useLanguage } from "../context/LanguageContext";
import { useConfirm } from "../context/ConfirmContext";
import {
  Box,
  Typography,
  Button,
  Paper,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Stack,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";

export default function Clinics() {
  const { clinics, users, addClinic, updateClinic, deleteClinic } = useData();
  const { t, lang } = useLanguage();
  const { confirmAction, showToast } = useConfirm();

  const doctorsList = useMemo(() => {
    return users.filter((u) => u.role === "doctor");
  }, [users]);

  const [open, setOpen] = useState(false);
  const [editingClinic, setEditingClinic] = useState(null);
  const [formData, setFormData] = useState({
    type: CLINIC_TYPES[0],
    name: "",
    doctorUsername: "",
  });

  const handleOpenAdd = () => {
    setEditingClinic(null);
    setFormData({
      type: CLINIC_TYPES[0],
      name: "",
      doctorUsername: doctorsList[0]?.username || "",
    });
    setOpen(true);
  };

  const handleOpenEdit = (clinic) => {
    setEditingClinic(clinic);
    setFormData({
      type: clinic.type,
      name: clinic.name,
      doctorUsername: clinic.doctorUsername,
    });
    setOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedDoc = doctorsList.find(
      (d) => d.username === formData.doctorUsername,
    );
    const payload = {
      type: formData.type,
      name: formData.name,
      doctorName: selectedDoc?.name || "Doctor",
      doctorUsername: formData.doctorUsername,
    };

    if (editingClinic) {
      confirmAction({
        type: "edit",
        onConfirm: () => {
          updateClinic(editingClinic.id, payload);
          setOpen(false);
          setEditingClinic(null);
        },
      });
    } else {
      addClinic(payload);
      setOpen(false);
      showToast(
        lang === "ar" ? "تمت إضافة العيادة بنجاح" : "Clinic added successfully",
        "success",
      );
    }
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
            {t("clinicsManagement")}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {t("clinicsManagementSub")}
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleOpenAdd}
          sx={{ alignSelf: { xs: "flex-start", sm: "auto" } }}
        >
          {t("addNewClinic")}
        </Button>
      </Box>

      {/* Clinics Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            lg: "repeat(3, 1fr)",
          },
          gap: { xs: 2, sm: 3 },
        }}
      >
        {clinics.map((clinic) => (
          <Paper
            key={clinic.id}
            sx={{
              p: { xs: 2.2, sm: 3 },
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 1,
              }}
            >
              <Chip
                icon={<LocalHospitalIcon sx={{ fontSize: 16 }} />}
                label={clinic.type}
                color="primary"
                variant="outlined"
                size="small"
                sx={{ fontWeight: 600, maxWidth: "70%" }}
              />
              <Stack direction="row" spacing={0.5} flexShrink={0}>
                <IconButton
                  size="small"
                  color="primary"
                  onClick={() => handleOpenEdit(clinic)}
                >
                  <EditOutlinedIcon fontSize="small" />
                </IconButton>
                <IconButton
                  size="small"
                  color="error"
                  onClick={() =>
                    confirmAction({
                      type: "delete",
                      onConfirm: () => deleteClinic(clinic.id),
                    })
                  }
                >
                  <DeleteOutlineIcon fontSize="small" />
                </IconButton>
              </Stack>
            </Box>

            <Typography variant="h6">{clinic.name}</Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                pt: 1.5,
                borderTop: "1px solid #F1F5F9",
                color: "text.secondary",
              }}
            >
              <MedicalServicesIcon fontSize="small" color="secondary" />
              <Typography variant="body2" fontWeight={500}>
                {clinic.doctorName}
              </Typography>
            </Box>
          </Paper>
        ))}
      </Box>

      {/* Add / Edit Clinic Dialog */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          {editingClinic ? t("editClinic") : t("addNewClinic")}
        </DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <Stack spacing={2.5} sx={{ mt: 1 }}>
              <TextField
                select
                label={t("clinicType")}
                value={formData.type}
                onChange={(e) =>
                  setFormData({ ...formData, type: e.target.value })
                }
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
                label={t("clinicName")}
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                fullWidth
                required
              />

              <TextField
                select
                label={t("assignedDoctor")}
                value={formData.doctorUsername}
                onChange={(e) =>
                  setFormData({ ...formData, doctorUsername: e.target.value })
                }
                fullWidth
                required
              >
                {doctorsList.map((doc) => (
                  <MenuItem key={doc.username} value={doc.username}>
                    {doc.name} ({doc.username})
                  </MenuItem>
                ))}
              </TextField>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button onClick={() => setOpen(false)} color="inherit">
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
