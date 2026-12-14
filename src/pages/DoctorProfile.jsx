import React, { useState, useMemo, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useData, DEFAULT_WORK_DAYS } from "../context/DataContext";
import { useLanguage } from "../context/LanguageContext";
import { useConfirm } from "../context/ConfirmContext";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Stack,
  Chip,
  Divider,
  Autocomplete,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
} from "@mui/material";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import AddIcon from "@mui/icons-material/Add";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import GroupAddOutlinedIcon from "@mui/icons-material/GroupAddOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";

const DAYS_OF_WEEK = [
  { id: 0, ar: "الأحد", en: "Sunday" },
  { id: 1, ar: "الإثنين", en: "Monday" },
  { id: 2, ar: "الثلاثاء", en: "Tuesday" },
  { id: 3, ar: "الأربعاء", en: "Wednesday" },
  { id: 4, ar: "الخميس", en: "Thursday" },
  { id: 5, ar: "الجمعة", en: "Friday" },
  { id: 6, ar: "السبت", en: "Saturday" },
];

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

const time12hToMinutes = (timeStr) => {
  if (!timeStr) return 0;
  const [clock, period] = timeStr.split(" ");
  let [hours, minutes] = clock.split(":").map(Number);
  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;
  return hours * 60 + minutes;
};

const BOTTOM_ONLY_AUTOCOMPLETE_PROPS = {
  popper: {
    placement: "bottom-start",
    modifiers: [
      { name: "flip", enabled: false },
      { name: "preventOverflow", options: { altAxis: true, tether: false } },
    ],
  },
  listbox: {
    sx: { maxHeight: 220 },
  },
};

export default function DoctorProfile() {
  const { user, updateCurrentUser } = useAuth();
  const {
    users,
    clinics,
    allSpecialties,
    updateDoctorProfile,
    addClinic,
    updateClinic,
  } = useData();
  const { t, lang } = useLanguage();
  const { showToast } = useConfirm();

  const currentDoctorRecord = useMemo(() => {
    return users.find((u) => u.username === user?.username) || user || {};
  }, [users, user]);

  const doctorsList = useMemo(() => {
    return users.filter((u) => u.role === "doctor");
  }, [users]);

  const myClinics = useMemo(() => {
    return clinics.filter(
      (c) =>
        c.ownerUsername === user?.username ||
        (c.doctors || []).some((d) => d.username === user?.username),
    );
  }, [clinics, user]);

  const [profileForm, setProfileForm] = useState({
    name: "",
    specialty: "",
    phone: "",
    experience: "",
    consultationFee: "",
    bio: "",
    workDays: DEFAULT_WORK_DAYS,
    workStart: "09:00 AM",
    workEnd: "06:30 PM",
  });

  useEffect(() => {
    setProfileForm({
      name: currentDoctorRecord.name || "",
      specialty: currentDoctorRecord.specialty || "",
      phone: currentDoctorRecord.phone || "",
      experience: currentDoctorRecord.experience || "",
      consultationFee: currentDoctorRecord.consultationFee || "",
      bio: currentDoctorRecord.bio || "",
      workDays:
        Array.isArray(currentDoctorRecord.workDays) &&
        currentDoctorRecord.workDays.length > 0
          ? currentDoctorRecord.workDays
          : DEFAULT_WORK_DAYS,
      workStart: currentDoctorRecord.workStart || "09:00 AM",
      workEnd: currentDoctorRecord.workEnd || "06:30 PM",
    });
  }, [currentDoctorRecord]);

  const toggleWorkDay = (dayId) => {
    setProfileForm((prev) => {
      const exists = prev.workDays.includes(dayId);
      if (exists && prev.workDays.length === 1) {
        showToast(
          lang === "ar"
            ? "يجب تحديد يوم دوام واحد على الأقل"
            : "At least one working day must be selected",
          "warning",
        );
        return prev;
      }
      const nextDays = exists
        ? prev.workDays.filter((d) => d !== dayId)
        : [...prev.workDays, dayId].sort((a, b) => a - b);
      return { ...prev, workDays: nextDays };
    });
  };

  const [clinicDialogOpen, setClinicDialogOpen] = useState(false);
  const [editingClinic, setEditingClinic] = useState(null);
  const [clinicForm, setClinicForm] = useState({
    name: "",
    type: "",
    city: "",
    address: "",
    phone: "",
    selectedDoctors: [],
  });

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!profileForm.name.trim()) return;

    const payload = {
      name: profileForm.name.trim(),
      specialty: profileForm.specialty.trim(),
      phone: profileForm.phone.trim(),
      experience: profileForm.experience.toString().trim(),
      consultationFee: profileForm.consultationFee.toString().trim(),
      bio: profileForm.bio.trim(),
      workDays: profileForm.workDays,
      workStart: profileForm.workStart,
      workEnd: profileForm.workEnd,
    };

    updateDoctorProfile(user.username, payload);
    updateCurrentUser(payload);
    showToast(t("profileSavedSuccess"), "success");
  };

  const openCreateClinic = () => {
    const meDoc = doctorsList.find((d) => d.username === user?.username);
    setEditingClinic(null);
    setClinicForm({
      name: "",
      type: profileForm.specialty || allSpecialties[0] || "",
      city: "",
      address: "",
      phone: profileForm.phone || "",
      selectedDoctors: meDoc ? [meDoc] : [],
    });
    setClinicDialogOpen(true);
  };

  const openEditClinic = (clinic) => {
    const existingUsernames = (clinic.doctors || []).map((d) => d.username);
    const matched = doctorsList.filter((d) =>
      existingUsernames.includes(d.username),
    );
    setEditingClinic(clinic);
    setClinicForm({
      name: clinic.name,
      type: clinic.type,
      city: clinic.city || "",
      address: clinic.address || "",
      phone: clinic.phone || "",
      selectedDoctors: matched,
    });
    setClinicDialogOpen(true);
  };

  const handleSaveClinic = (e) => {
    e.preventDefault();
    if (!clinicForm.name.trim() || clinicForm.selectedDoctors.length === 0) {
      return;
    }

    const hasCurrentDoc = clinicForm.selectedDoctors.some(
      (d) => d.username === user?.username,
    );
    const meDoc = doctorsList.find((d) => d.username === user?.username);
    const finalDoctorsList =
      !hasCurrentDoc && meDoc
        ? [meDoc, ...clinicForm.selectedDoctors]
        : clinicForm.selectedDoctors;

    const doctorsPayload = finalDoctorsList.map((doc) => ({
      username: doc.username,
      name: doc.name,
      specialty: doc.specialty || clinicForm.type,
    }));

    const payload = {
      name: clinicForm.name.trim(),
      type: clinicForm.type.trim(),
      city: clinicForm.city.trim(),
      address: clinicForm.address.trim(),
      phone: clinicForm.phone.trim(),
      ownerUsername: editingClinic?.ownerUsername || user.username,
      doctors: doctorsPayload,
      doctorName: doctorsPayload[0].name,
      doctorUsername: doctorsPayload[0].username,
    };

    if (editingClinic) {
      updateClinic(editingClinic.id, payload);
      showToast(t("clinicUpdatedSuccess"), "success");
    } else {
      addClinic(payload);
      showToast(t("clinicCreatedSuccess"), "success");
    }

    setClinicDialogOpen(false);
    setEditingClinic(null);
  };

  const validEndSlots = useMemo(() => {
    const startMins = time12hToMinutes(profileForm.workStart);
    return TIME_SLOTS_12H.filter((s) => time12hToMinutes(s) > startMins);
  }, [profileForm.workStart]);

  return (
    <Box>
      <Typography
        variant="h5"
        gutterBottom
        sx={{ fontSize: { xs: "1.25rem", sm: "1.5rem" } }}
      >
        {t("doctorProfileTitle")}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5 }}>
        {t("doctorProfileSub")}
      </Typography>

      {/* القسم الأول: الملف المهني وأيام وساعات الدوام */}
      <Paper sx={{ p: { xs: 2.2, sm: 3.5 }, mb: 4 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 2,
            mb: 3,
          }}
        >
          <Avatar
            sx={{
              width: 56,
              height: 56,
              bgcolor: "primary.main",
              fontSize: "1.35rem",
              fontWeight: 700,
            }}
          >
            {(profileForm.name || "D").charAt(0).toUpperCase()}
          </Avatar>
          <Box>
            <Stack direction="row" spacing={1} alignItems="center">
              <BadgeOutlinedIcon color="primary" fontSize="small" />
              <Typography variant="h6">
                {t("personalAndProfessional")}
              </Typography>
            </Stack>
            <Typography variant="caption" color="text.secondary" dir="ltr">
              @{user?.username}
            </Typography>
          </Box>
        </Box>

        <form onSubmit={handleSaveProfile}>
          <Stack spacing={2.5}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                gap: 2.5,
              }}
            >
              <TextField
                label={t("fullName")}
                value={profileForm.name}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, name: e.target.value })
                }
                fullWidth
                required
              />

              <Autocomplete
                freeSolo
                options={allSpecialties}
                value={profileForm.specialty}
                onChange={(_, newValue) =>
                  setProfileForm({ ...profileForm, specialty: newValue || "" })
                }
                onInputChange={(_, newInput) =>
                  setProfileForm({ ...profileForm, specialty: newInput })
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label={t("specialty")}
                    fullWidth
                    required
                  />
                )}
              />
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
                gap: 2.5,
              }}
            >
              <TextField
                label={t("phone")}
                value={profileForm.phone}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, phone: e.target.value })
                }
                inputProps={{ dir: "ltr" }}
                fullWidth
              />

              <TextField
                label={t("yearsOfExperience")}
                type="number"
                inputProps={{ min: 0, max: 60 }}
                value={profileForm.experience}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, experience: e.target.value })
                }
                fullWidth
              />

              <TextField
                label={t("consultationFee")}
                type="number"
                inputProps={{ min: 0 }}
                value={profileForm.consultationFee}
                onChange={(e) =>
                  setProfileForm({
                    ...profileForm,
                    consultationFee: e.target.value,
                  })
                }
                fullWidth
              />
            </Box>

            <TextField
              label={t("doctorBio")}
              multiline
              rows={2}
              value={profileForm.bio}
              onChange={(e) =>
                setProfileForm({ ...profileForm, bio: e.target.value })
              }
              fullWidth
            />

            <Divider />

            {/* أيام الدوام الأسبوعية */}
            <Box>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                sx={{ mb: 1.5 }}
              >
                <EventAvailableOutlinedIcon color="primary" fontSize="small" />
                <Typography variant="subtitle1" fontWeight={700}>
                  {lang === "ar" ? "أيام الدوام الأسبوعية" : "Working Days"}
                </Typography>
              </Stack>
              <Typography
                variant="caption"
                color="text.secondary"
                display="block"
                sx={{ mb: 1.5 }}
              >
                {lang === "ar"
                  ? "حدد الأيام التي تتواجد فيها بالعيادة؛ سيتم تعطيل باقي الأيام تلقائياً في تقويم الحجز لدى المرضى."
                  : "Select your active clinic days; unselected days will automatically be disabled for patient bookings."}
              </Typography>

              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {DAYS_OF_WEEK.map((day) => {
                  const active = profileForm.workDays.includes(day.id);
                  return (
                    <Chip
                      key={day.id}
                      label={lang === "ar" ? day.ar : day.en}
                      onClick={() => toggleWorkDay(day.id)}
                      color={active ? "primary" : "default"}
                      variant={active ? "filled" : "outlined"}
                      sx={{
                        fontWeight: 600,
                        px: 1,
                        cursor: "pointer",
                      }}
                    />
                  );
                })}
              </Stack>
            </Box>

            {/* ساعات الدوام اليومية */}
            <Box>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                sx={{ mb: 2 }}
              >
                <AccessTimeOutlinedIcon color="secondary" fontSize="small" />
                <Typography variant="subtitle1" fontWeight={700}>
                  {t("workingHours")}
                </Typography>
              </Stack>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                  gap: 2.5,
                }}
              >
                <Autocomplete
                  options={TIME_SLOTS_12H.slice(0, -1)}
                  value={profileForm.workStart}
                  onChange={(_, val) => {
                    if (!val) return;
                    const newStartMins = time12hToMinutes(val);
                    const currentEndMins = time12hToMinutes(
                      profileForm.workEnd,
                    );
                    const nextEnd =
                      currentEndMins <= newStartMins
                        ? TIME_SLOTS_12H.find(
                            (s) => time12hToMinutes(s) > newStartMins,
                          ) || "06:30 PM"
                        : profileForm.workEnd;
                    setProfileForm({
                      ...profileForm,
                      workStart: val,
                      workEnd: nextEnd,
                    });
                  }}
                  disableClearable
                  openOnFocus
                  slotProps={BOTTOM_ONLY_AUTOCOMPLETE_PROPS}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={t("workStart")}
                      inputProps={{
                        ...params.inputProps,
                        readOnly: true,
                        dir: "ltr",
                      }}
                    />
                  )}
                />

                <Autocomplete
                  options={
                    validEndSlots.length > 0 ? validEndSlots : ["06:30 PM"]
                  }
                  value={profileForm.workEnd}
                  onChange={(_, val) => {
                    if (val) setProfileForm({ ...profileForm, workEnd: val });
                  }}
                  disableClearable
                  openOnFocus
                  slotProps={BOTTOM_ONLY_AUTOCOMPLETE_PROPS}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={t("workEnd")}
                      inputProps={{
                        ...params.inputProps,
                        readOnly: true,
                        dir: "ltr",
                      }}
                    />
                  )}
                />
              </Box>
            </Box>

            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                startIcon={<SaveOutlinedIcon />}
                sx={{ px: 4 }}
              >
                {t("save")}
              </Button>
            </Box>
          </Stack>
        </form>
      </Paper>

      {/* القسم الثاني: إدارة عيادات الطبيب وعناوينها وأرقام تواصلها */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "stretch", sm: "center" },
          gap: 2,
          mb: 2.5,
        }}
      >
        <Typography variant="h6">{t("myClinicsTitle")}</Typography>
        <Button
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={openCreateClinic}
          sx={{ alignSelf: { xs: "flex-start", sm: "auto" } }}
        >
          {t("createNewClinicBtn")}
        </Button>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "1fr 1fr",
          },
          gap: 2.5,
        }}
      >
        {myClinics.map((clinic) => {
          const team = clinic.doctors || [];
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
                    sx={{ fontWeight: 600 }}
                  />

                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<EditOutlinedIcon />}
                    onClick={() => openEditClinic(clinic)}
                  >
                    {t("edit")}
                  </Button>
                </Box>

                <Typography variant="h6">{clinic.name}</Typography>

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
                          ? "أضف عنوان العيادة ليظهر للمرضى"
                          : "Add clinic address for patients")}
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

              <Box sx={{ pt: 1.5, borderTop: "1px solid #F1F5F9" }}>
                <Stack
                  direction="row"
                  spacing={0.8}
                  alignItems="center"
                  sx={{ mb: 1, color: "text.secondary" }}
                >
                  <GroupAddOutlinedIcon fontSize="small" color="secondary" />
                  <Typography variant="caption" fontWeight={700}>
                    {t("manageClinicDoctors")} ({team.length})
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={0.8} flexWrap="wrap" useFlexGap>
                  {team.map((doc) => (
                    <Chip
                      key={doc.username}
                      label={
                        doc.username === user?.username
                          ? `${doc.name} (${lang === "ar" ? "أنت" : "You"})`
                          : doc.name
                      }
                      size="small"
                      color={
                        doc.username === user?.username ? "primary" : "default"
                      }
                      variant={
                        doc.username === user?.username ? "filled" : "outlined"
                      }
                      sx={{ fontWeight: 600 }}
                    />
                  ))}
                </Stack>
              </Box>
            </Paper>
          );
        })}
      </Box>

      {/* نافذة إنشاء / تعديل العيادة وعنوانها وأرقامها */}
      <Dialog
        open={clinicDialogOpen}
        onClose={() => setClinicDialogOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          {editingClinic ? t("editClinic") : t("createNewClinicBtn")}
        </DialogTitle>
        <form onSubmit={handleSaveClinic}>
          <DialogContent>
            <Stack spacing={2.5} sx={{ mt: 1 }}>
              <TextField
                label={t("clinicName")}
                value={clinicForm.name}
                onChange={(e) =>
                  setClinicForm({ ...clinicForm, name: e.target.value })
                }
                fullWidth
                required
              />

              <Autocomplete
                freeSolo
                options={allSpecialties}
                value={clinicForm.type}
                onChange={(_, val) =>
                  setClinicForm({ ...clinicForm, type: val || "" })
                }
                onInputChange={(_, val) =>
                  setClinicForm({ ...clinicForm, type: val })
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

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                  gap: 2,
                }}
              >
                <TextField
                  label={t("city")}
                  value={clinicForm.city}
                  onChange={(e) =>
                    setClinicForm({ ...clinicForm, city: e.target.value })
                  }
                  fullWidth
                />

                <TextField
                  label={t("clinicPhone")}
                  value={clinicForm.phone}
                  onChange={(e) =>
                    setClinicForm({ ...clinicForm, phone: e.target.value })
                  }
                  inputProps={{ dir: "ltr" }}
                  fullWidth
                />
              </Box>

              <TextField
                label={t("clinicAddress")}
                value={clinicForm.address}
                onChange={(e) =>
                  setClinicForm({ ...clinicForm, address: e.target.value })
                }
                fullWidth
              />

              <Autocomplete
                multiple
                options={doctorsList}
                getOptionLabel={(option) =>
                  `${option.name}${option.specialty ? ` — (${option.specialty})` : ""}`
                }
                isOptionEqualToValue={(opt, val) =>
                  opt.username === val.username
                }
                value={clinicForm.selectedDoctors}
                onChange={(_, newDocs) =>
                  setClinicForm({ ...clinicForm, selectedDoctors: newDocs })
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label={t("addDoctorToClinic")}
                    fullWidth
                  />
                )}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button onClick={() => setClinicDialogOpen(false)} color="inherit">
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
