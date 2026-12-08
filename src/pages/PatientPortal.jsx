import React, { useState, useMemo, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { useLanguage } from "../context/LanguageContext";
import { useConfirm } from "../context/ConfirmContext";
import {
  Box,
  Typography,
  Paper,
  TextField,
  MenuItem,
  Button,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Alert,
  Autocomplete,
} from "@mui/material";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";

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

// تحويل وقت 12 ساعة إلى دقائق من بداية اليوم للمقارنة الدقيقة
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

export default function PatientPortal() {
  const { user } = useAuth();
  const {
    clinics,
    users,
    appointments,
    addAppointment,
    updateAppointmentStatus,
  } = useData();
  const { t, lang } = useLanguage();
  const { confirmAction } = useConfirm();

  const availableTypes = useMemo(() => {
    return Array.from(
      new Set(clinics.map((c) => c.type?.trim()).filter(Boolean)),
    );
  }, [clinics]);

  const upcomingDates = useMemo(() => {
    const days = [];
    for (let i = 0; i < 14; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      days.push(d.toISOString().split("T")[0]);
    }
    return days;
  }, []);

  const [clinicType, setClinicType] = useState("");
  const [selectedClinicId, setSelectedClinicId] = useState("");
  const [selectedDoctorUsername, setSelectedDoctorUsername] = useState("");
  const [date, setDate] = useState(upcomingDates[0] || "");
  const [time, setTime] = useState(TIME_SLOTS_12H[0]);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (availableTypes.length === 0) {
      setClinicType("");
    } else if (!availableTypes.includes(clinicType)) {
      setClinicType(availableTypes[0]);
    }
  }, [availableTypes, clinicType]);

  const filteredClinics = useMemo(() => {
    return clinics.filter((c) => c.type?.trim() === clinicType);
  }, [clinics, clinicType]);

  useEffect(() => {
    if (filteredClinics.length > 0) {
      const stillExists = filteredClinics.some(
        (c) => String(c.id) === String(selectedClinicId),
      );
      if (!stillExists) {
        setSelectedClinicId(filteredClinics[0].id);
      }
    } else {
      setSelectedClinicId("");
    }
  }, [filteredClinics, selectedClinicId]);

  const selectedClinic = useMemo(() => {
    return clinics.find((c) => String(c.id) === String(selectedClinicId));
  }, [clinics, selectedClinicId]);

  // قائمة الأطباء العاملين في العيادة المختارة
  const clinicDoctors = useMemo(() => {
    return selectedClinic?.doctors || [];
  }, [selectedClinic]);

  useEffect(() => {
    if (clinicDoctors.length > 0) {
      const stillExists = clinicDoctors.some(
        (d) => d.username === selectedDoctorUsername,
      );
      if (!stillExists) {
        setSelectedDoctorUsername(clinicDoctors[0].username);
      }
    } else {
      setSelectedDoctorUsername("");
    }
  }, [clinicDoctors, selectedDoctorUsername]);

  const selectedDoctorFull = useMemo(() => {
    return users.find((u) => u.username === selectedDoctorUsername);
  }, [users, selectedDoctorUsername]);

  // تصفية الساعات المتاحة حسب دوام الطبيب المختار
  const doctorWorkingSlots = useMemo(() => {
    const startMins = time12hToMinutes(
      selectedDoctorFull?.workStart || "09:00 AM",
    );
    const endMins = time12hToMinutes(selectedDoctorFull?.workEnd || "06:30 PM");
    return TIME_SLOTS_12H.filter((slot) => {
      const m = time12hToMinutes(slot);
      return m >= startMins && m <= endMins;
    });
  }, [selectedDoctorFull]);

  // حساب الساعات المحجوزة أو المنقضية
  const unavailableSlotsMap = useMemo(() => {
    const map = new Map();
    if (!selectedDoctorUsername || !date) return map;

    const now = new Date();
    const todayStr = now.toISOString().split("T")[0];
    const currentMins = now.getHours() * 60 + now.getMinutes();

    doctorWorkingSlots.forEach((slot) => {
      if (date === todayStr && time12hToMinutes(slot) <= currentMins) {
        map.set(slot, "passed");
      }
    });

    appointments.forEach((app) => {
      if (
        app.status !== "Cancelled" &&
        app.date === date &&
        app.doctorUsername === selectedDoctorUsername
      ) {
        map.set(app.time, "booked");
      }
    });

    return map;
  }, [appointments, selectedDoctorUsername, date, doctorWorkingSlots]);

  useEffect(() => {
    if (!doctorWorkingSlots.includes(time) || unavailableSlotsMap.has(time)) {
      const firstFree = doctorWorkingSlots.find(
        (slot) => !unavailableSlotsMap.has(slot),
      );
      setTime(firstFree || "");
    }
  }, [doctorWorkingSlots, unavailableSlotsMap, time]);

  const myAppointments = useMemo(() => {
    return appointments.filter((a) => a.patientUsername === user?.username);
  }, [appointments, user]);

  const handleBook = (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    const chosenDoc = clinicDoctors.find(
      (d) => d.username === selectedDoctorUsername,
    );
    if (!selectedClinic || !chosenDoc || !date || !time) return;

    const res = addAppointment({
      patientName: user.name,
      patientUsername: user.username,
      clinicId: selectedClinic.id,
      clinicType: selectedClinic.type,
      clinicName: selectedClinic.name,
      doctorName: chosenDoc.name,
      doctorUsername: chosenDoc.username,
      date,
      time,
    });

    if (!res?.success) {
      setErrorMsg(
        lang === "ar"
          ? "عذراً، هذا الموعد محجوز مسبقاً لدى هذا الطبيب. يرجى اختيار ساعة أخرى."
          : "Sorry, this time slot is already booked with this doctor. Please pick another time.",
      );
      return;
    }

    setSuccessMsg(t("bookingSuccess"));
    setTimeout(() => setSuccessMsg(""), 4000);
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
        {t("patientPortalTitle")}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5 }}>
        {t("patientPortalSub")}
      </Typography>

      <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2.5 }}>
          {t("bookNewAppointment")}
        </Typography>

        {successMsg && (
          <Alert severity="success" sx={{ mb: 2.5 }}>
            {successMsg}
          </Alert>
        )}

        {errorMsg && (
          <Alert severity="error" sx={{ mb: 2.5 }}>
            {errorMsg}
          </Alert>
        )}

        <form onSubmit={handleBook}>
          <Stack spacing={2.5}>
            {/* الصف الأول: التخصص + العيادة + الطبيب */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
                gap: 2.5,
              }}
            >
              <TextField
                select
                label={t("stepClinicType")}
                value={clinicType}
                onChange={(e) => setClinicType(e.target.value)}
                SelectProps={{ MenuProps: { disableScrollLock: true } }}
                fullWidth
                required
                disabled={availableTypes.length === 0}
              >
                {availableTypes.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                label={t("stepClinicName")}
                value={selectedClinicId}
                onChange={(e) => setSelectedClinicId(e.target.value)}
                SelectProps={{ MenuProps: { disableScrollLock: true } }}
                fullWidth
                required
                disabled={filteredClinics.length === 0}
                helperText={
                  filteredClinics.length === 0
                    ? t("noClinicsInType")
                    : t("chooseClinicHelper")
                }
              >
                {filteredClinics.map((clinic) => (
                  <MenuItem key={clinic.id} value={clinic.id}>
                    {clinic.name}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                label={t("stepDoctorName")}
                value={selectedDoctorUsername}
                onChange={(e) => setSelectedDoctorUsername(e.target.value)}
                SelectProps={{ MenuProps: { disableScrollLock: true } }}
                fullWidth
                required
                disabled={clinicDoctors.length === 0}
                helperText={
                  selectedDoctorFull?.consultationFee
                    ? `${t("consultationFee")}: $${selectedDoctorFull.consultationFee}`
                    : t("chooseDoctorHelper")
                }
              >
                {clinicDoctors.map((doc) => (
                  <MenuItem key={doc.username} value={doc.username}>
                    {doc.name}
                  </MenuItem>
                ))}
              </TextField>
            </Box>

            {/* الصف الثاني: التاريخ + الوقت + زر التأكيد */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr auto" },
                gap: 2.5,
                alignItems: "start",
              }}
            >
              <Autocomplete
                options={upcomingDates}
                value={date || null}
                onChange={(_, newValue) => {
                  if (newValue) setDate(newValue);
                }}
                disableClearable
                openOnFocus
                slotProps={BOTTOM_ONLY_AUTOCOMPLETE_PROPS}
                renderOption={(props, option) => {
                  const { key, ...rest } = props;
                  return (
                    <Box
                      component="li"
                      key={key}
                      {...rest}
                      sx={{
                        py: 1,
                        px: 2,
                        fontWeight: option === date ? 700 : 400,
                      }}
                    >
                      <span dir="ltr">{option}</span>
                    </Box>
                  );
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label={t("date")}
                    required
                    inputProps={{
                      ...params.inputProps,
                      readOnly: true,
                      dir: "ltr",
                    }}
                  />
                )}
              />

              <Autocomplete
                options={doctorWorkingSlots}
                value={time || null}
                onChange={(_, newValue) => {
                  if (newValue && !unavailableSlotsMap.has(newValue)) {
                    setTime(newValue);
                  }
                }}
                getOptionDisabled={(option) => unavailableSlotsMap.has(option)}
                disableClearable
                openOnFocus
                slotProps={BOTTOM_ONLY_AUTOCOMPLETE_PROPS}
                renderOption={(props, option) => {
                  const { key, ...rest } = props;
                  const reason = unavailableSlotsMap.get(option);
                  return (
                    <Box
                      component="li"
                      key={key}
                      {...rest}
                      sx={{
                        display: "flex",
                        justifyContent: "space-between !important",
                        alignItems: "center",
                        width: "100%",
                        py: 1,
                        px: 2,
                        fontWeight: option === time ? 700 : 400,
                      }}
                    >
                      <span dir="ltr">{option}</span>
                      {reason && (
                        <Chip
                          label={t(reason)}
                          size="small"
                          color={reason === "booked" ? "error" : "default"}
                          variant="outlined"
                          sx={{
                            height: 22,
                            fontSize: "0.72rem",
                            fontWeight: 600,
                          }}
                        />
                      )}
                    </Box>
                  );
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label={t("time")}
                    required
                    inputProps={{
                      ...params.inputProps,
                      readOnly: true,
                      dir: "ltr",
                    }}
                    helperText={
                      !time && selectedClinic
                        ? lang === "ar"
                          ? "جميع مواعيد هذا اليوم محجوزة أو منتهية، اختر تاريخاً آخر"
                          : "No available slots on this date, please pick another date"
                        : ""
                    }
                  />
                )}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                startIcon={<EventAvailableIcon />}
                disabled={
                  !selectedClinicId || !selectedDoctorUsername || !date || !time
                }
                fullWidth
                sx={{ height: 53, px: 3 }}
              >
                {t("confirmBooking")}
              </Button>
            </Box>
          </Stack>
        </form>
      </Paper>

      <Typography variant="h6" sx={{ mb: 2 }}>
        {t("myAppointments")}
      </Typography>

      <TableContainer component={Paper} sx={{ overflowX: "auto" }}>
        <Table sx={{ minWidth: 740 }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {t("clinicType")}
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {t("clinicName")}
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>{t("doctor")}</TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {t("dateAndTime")}
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {t("doctorNotes")}
              </TableCell>
              <TableCell sx={{ whiteSpace: "nowrap" }}>{t("status")}</TableCell>
              <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                {t("actions")}
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {myAppointments.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  align="center"
                  sx={{ py: 4, color: "text.secondary" }}
                >
                  {t("noPatientAppointments")}
                </TableCell>
              </TableRow>
            ) : (
              myAppointments.map((app) => (
                <TableRow key={app.id} hover>
                  <TableCell sx={{ whiteSpace: "nowrap" }}>
                    {app.clinicType}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap" }}>
                    {app.clinicName}
                  </TableCell>
                  <TableCell sx={{ whiteSpace: "nowrap" }}>
                    {app.doctorName}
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
                    {app.status === "Pending" ? (
                      <Button
                        size="small"
                        variant="outlined"
                        color="error"
                        startIcon={<CancelOutlinedIcon />}
                        onClick={() =>
                          confirmAction({
                            type: "delete",
                            title: t("cancelAppointment"),
                            message:
                              lang === "ar"
                                ? "هل أنت متأكد من إلغاء هذا الموعد؟"
                                : "Are you sure you want to cancel this appointment?",
                            onConfirm: () =>
                              updateAppointmentStatus(app.id, "Cancelled"),
                          })
                        }
                      >
                        {t("cancelAppointment")}
                      </Button>
                    ) : (
                      "—"
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
