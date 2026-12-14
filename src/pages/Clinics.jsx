import React, { useState, useMemo } from "react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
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
  Stack,
  Autocomplete,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";

export default function Clinics() {
  const { user } = useAuth();
  const {
    clinics,
    users,
    allSpecialties,
    addClinic,
    updateClinic,
    deleteClinic,
  } = useData();
  const { t, lang } = useLanguage();
  const { confirmAction, showToast } = useConfirm();

  const isClinicAdminOnly = user?.role === "doctor" && Boolean(user?.isAdmin);

  // العيادات المرئية: الآدمن العام يرى الكل، والطبيب المدير يرى عياداته فقط
  const visibleClinics = useMemo(() => {
    if (!isClinicAdminOnly) return clinics;
    return clinics.filter(
      (c) =>
        c.ownerUsername === user?.username ||
        (c.doctors || []).some((d) => d.username === user?.username),
    );
  }, [clinics, isClinicAdminOnly, user]);

  const doctorsList = useMemo(() => {
    return users.filter((u) => u.role === "doctor");
  }, [users]);

  const [open, setOpen] = useState(false);
  const [editingClinic, setEditingClinic] = useState(null);
  const [formData, setFormData] = useState({
    type: "",
    name: "",
    city: "",
    address: "",
    phone: "",
    selectedDoctors: [],
  });

  const handleOpenAdd = () => {
    const defaultDoc = isClinicAdminOnly
      ? doctorsList.find((d) => d.username === user?.username) || doctorsList[0]
      : doctorsList[0];

    setEditingClinic(null);
    setFormData({
      type: defaultDoc?.specialty || allSpecialties[0] || "",
      name: "",
      city: "",
      address: "",
      phone: "",
      selectedDoctors: defaultDoc ? [defaultDoc] : [],
    });
    setOpen(true);
  };

  const handleOpenEdit = (clinic) => {
    const existingUsernames = (clinic.doctors || []).map((d) => d.username);
    const matchedDocs = doctorsList.filter((d) =>
      existingUsernames.includes(d.username),
    );
    setEditingClinic(clinic);
    setFormData({
      type: clinic.type,
      name: clinic.name,
      city: clinic.city || "",
      address: clinic.address || "",
      phone: clinic.phone || "",
      selectedDoctors: matchedDocs,
    });
    setOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.selectedDoctors.length === 0) return;

    let finalSelectedDocs = formData.selectedDoctors;
    if (isClinicAdminOnly) {
      const hasMe = finalSelectedDocs.some((d) => d.username === user?.username);
      const meDoc = doctorsList.find((d) => d.username === user?.username);
      if (!hasMe && meDoc) {
        finalSelectedDocs = [meDoc, ...finalSelectedDocs];
      }
    }

    const doctorsPayload = finalSelectedDocs.map((doc) => ({
      username: doc.username,
      name: doc.name,
      specialty: doc.specialty || formData.type,
    }));

    const payload = {
      type: formData.type,
      name: formData.name,
      city: formData.city,
      address: formData.address,
      phone: formData.phone,
      ownerUsername: isClinicAdminOnly
        ? user.username
        : editingClinic?.ownerUsername || doctorsPayload[0].username,
      doctors: doctorsPayload,
      doctorName: doctorsPayload[0].name,
      doctorUsername: doctorsPayload[0].username,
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
            {isClinicAdminOnly
              ? lang === "ar"
                ? "إدارة عياداتي"
                : "My Clinics Management"
              : t("clinicsManagement")}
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
        {visibleClinics.map((clinic) => {
          const clinicDoctors = clinic.doctors || [];
          const fullAddress = [clinic.city, clinic.address]
            .filter(Boolean)
            .join(" — ");

          return (
            <Paper
              key={clinic.id}
              sx={{
                p: { xs: 2.2, sm: 3 },
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 2,
              }}
            >
              <Stack spacing={1.5}>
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

                {/* العنوان ورقم الهاتف */}
                <Stack spacing={0.8} sx={{ color: "text.secondary" }}>
                  <Box
                    sx={{ display: "flex", alignItems: "flex-start", gap: 0.8 }}
                  >
                    <LocationOnOutlinedIcon
                      fontSize="small"
                      sx={{ color: "primary.main", mt: 0.2, flexShrink: 0 }}
                    />
                    <Typography variant="body2">
                      {fullAddress ||
                        (lang === "ar"
                          ? "لم يُحدد العنوان بعد"
                          : "Address not specified")}
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                    <PhoneOutlinedIcon
                      fontSize="small"
                      sx={{ color: "secondary.main", flexShrink: 0 }}
                    />
                    <Typography variant="body2" dir="ltr">
                      {clinic.phone || "—"}
                    </Typography>
                  </Box>
                </Stack>
              </Stack>

              <Box
                sx={{
                  pt: 1.5,
                  borderTop: "1px solid #F1F5F9",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.8,
                    mb: 1,
                    color: "text.secondary",
                  }}
                >
                  <MedicalServicesIcon fontSize="small" color="secondary" />
                  <Typography variant="caption" fontWeight={700}>
                    {t("assignedDoctors")} ({clinicDoctors.length})
                  </Typography>
                </Box>
                <Stack direction="row" spacing={0.8} flexWrap="wrap" useFlexGap>
                  {clinicDoctors.map((doc) => (
                    <Chip
                      key={doc.username}
                      label={doc.name}
                      size="small"
                      variant="filled"
                      sx={{
                        bgcolor: "#F1F5F9",
                        fontWeight: 600,
                        fontSize: "0.78rem",
                      }}
                    />
                  ))}
                </Stack>
              </Box>
            </Paper>
          );
        })}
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
              <Autocomplete
                multiple
                options={doctorsList}
                getOptionLabel={(option) =>
                  `${option.name}${option.specialty ? ` — (${option.specialty})` : ""}`
                }
                isOptionEqualToValue={(opt, val) =>
                  opt.username === val.username
                }
                value={formData.selectedDoctors}
                onChange={(_, newDocs) => {
                  const firstSpec = newDocs[0]?.specialty;
                  setFormData((prev) => ({
                    ...prev,
                    selectedDoctors: newDocs,
                    type: !editingClinic && firstSpec ? firstSpec : prev.type,
                  }));
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label={t("assignedDoctors")}
                    placeholder={
                      lang === "ar"
                        ? "اختر طبيباً أو أكثر..."
                        : "Select one or more doctors..."
                    }
                    required={formData.selectedDoctors.length === 0}
                    fullWidth
                  />
                )}
              />

              <Autocomplete
                freeSolo
                options={allSpecialties}
                value={formData.type}
                onChange={(_, newValue) =>
                  setFormData({ ...formData, type: newValue || "" })
                }
                onInputChange={(_, newInputValue) =>
                  setFormData({ ...formData, type: newInputValue })
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label={t("clinicType")}
                    fullWidth
                    required
                  />
                )}
              />

              <TextField
                label={t("clinicName")}
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                fullWidth
                required
              />

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                  gap: 2,
                }}
              >
                <TextField
                  label={t("city")}
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                  fullWidth
                />

                <TextField
                  label={t("clinicPhone")}
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  inputProps={{ dir: "ltr" }}
                  fullWidth
                />
              </Box>

              <TextField
                label={t("clinicAddress")}
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                fullWidth
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button onClick={() => setOpen(false)} color="inherit">
              {t("cancel")}
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={formData.selectedDoctors.length === 0}
            >
              {t("save")}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}
