import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
} from "react";

const DataContext = createContext();

export const CLINIC_TYPES = [
  "Dental (أسنان)",
  "Cardiology (قلبية)",
  "Pediatrics (أطفال)",
  "Dermatology (جلدية)",
  "Ophthalmology (عينية)",
];

const initialUsers = [
  {
    id: 1,
    username: "admin",
    password: "123",
    name: "System Admin",
    role: "admin",
    specialty: "",
  },
  {
    id: 2,
    username: "dr_ahmad",
    password: "123",
    name: "Dr. Ahmad",
    role: "doctor",
    specialty: "Cardiology (قلبية)",
    phone: "0933112233",
    experience: "10",
    consultationFee: "25",
    bio: "Consultant Cardiologist specialized in preventive cardiology and ECG diagnostics.",
    workStart: "09:00 AM",
    workEnd: "05:00 PM",
  },
  {
    id: 3,
    username: "dr_sara",
    password: "123",
    name: "Dr. Sara",
    role: "doctor",
    specialty: "Dental (أسنان)",
    phone: "0944556677",
    experience: "7",
    consultationFee: "20",
    bio: "Cosmetic and restorative dental specialist.",
    workStart: "09:00 AM",
    workEnd: "06:30 PM",
  },
  {
    id: 4,
    username: "patient1",
    password: "123",
    name: "Omar Khaled",
    role: "patient",
    specialty: "",
  },
  {
    id: 5,
    username: "patient2",
    password: "123",
    name: "Lina Hasan",
    role: "patient",
    specialty: "",
  },
];

const initialClinics = [
  {
    id: 1,
    type: "Cardiology (قلبية)",
    name: "Al-Noor Heart Clinic",
    ownerUsername: "dr_ahmad",
    doctors: [
      {
        username: "dr_ahmad",
        name: "Dr. Ahmad",
        specialty: "Cardiology (قلبية)",
      },
    ],
    doctorName: "Dr. Ahmad",
    doctorUsername: "dr_ahmad",
  },
  {
    id: 2,
    type: "Dental (أسنان)",
    name: "Al-Shifa Dental Center",
    ownerUsername: "dr_sara",
    doctors: [
      {
        username: "dr_sara",
        name: "Dr. Sara",
        specialty: "Dental (أسنان)",
      },
    ],
    doctorName: "Dr. Sara",
    doctorUsername: "dr_sara",
  },
  {
    id: 3,
    type: "Dental (أسنان)",
    name: "Smile Care Clinic",
    ownerUsername: "dr_sara",
    doctors: [
      {
        username: "dr_sara",
        name: "Dr. Sara",
        specialty: "Dental (أسنان)",
      },
    ],
    doctorName: "Dr. Sara",
    doctorUsername: "dr_sara",
  },
];

const initialPatients = [
  {
    id: 1,
    name: "Omar Khaled",
    age: 28,
    phone: "0912345678",
    gender: "Male",
    username: "patient1",
    bloodType: "O+",
    allergies: "Penicillin",
    chronicConditions: "None",
  },
  {
    id: 2,
    name: "Lina Hasan",
    age: 24,
    phone: "0987654321",
    gender: "Female",
    username: "patient2",
    bloodType: "A+",
    allergies: "None",
    chronicConditions: "Mild Asthma",
  },
];

const initialAppointments = [
  {
    id: 101,
    patientName: "Omar Khaled",
    patientUsername: "patient1",
    clinicId: 1,
    clinicType: "Cardiology (قلبية)",
    clinicName: "Al-Noor Heart Clinic",
    doctorName: "Dr. Ahmad",
    doctorUsername: "dr_ahmad",
    date: "2026-12-10",
    time: "10:00 AM",
    status: "Pending",
    notes: "",
  },
];

const initialMedicalRecords = [
  {
    id: 5001,
    patientUsername: "patient1",
    patientName: "Omar Khaled",
    doctorName: "Dr. Ahmad",
    doctorUsername: "dr_ahmad",
    clinicName: "Al-Noor Heart Clinic",
    date: "2026-11-15",
    diagnosis: "Routine Cardiovascular Checkup — Normal ECG",
    prescription: "Vitamin D3 5000 IU (Once weekly for 8 weeks)",
    notes: "Blood pressure 118/78 mmHg. Recommended regular cardio exercise.",
  },
];

const loadFromStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

// توحيد بنية العيادة لدعم تعدد الأطباء مع الحفاظ على التوافق مع البيانات القديمة
const normalizeClinic = (c) => {
  if (Array.isArray(c.doctors) && c.doctors.length > 0) {
    return {
      ...c,
      ownerUsername: c.ownerUsername || c.doctors[0].username,
      doctorName: c.doctors[0].name,
      doctorUsername: c.doctors[0].username,
    };
  }
  const fallbackDoc = c.doctorUsername
    ? [
        {
          username: c.doctorUsername,
          name: c.doctorName || c.doctorUsername,
          specialty: c.type || "",
        },
      ]
    : [];
  return {
    ...c,
    ownerUsername: c.ownerUsername || c.doctorUsername || "",
    doctors: fallbackDoc,
  };
};

export const DataProvider = ({ children }) => {
  const [users, setUsers] = useState(() =>
    loadFromStorage("med_users", initialUsers),
  );
  const [clinics, setClinics] = useState(() =>
    loadFromStorage("med_clinics", initialClinics).map(normalizeClinic),
  );
  const [patients, setPatients] = useState(() =>
    loadFromStorage("med_patients", initialPatients),
  );
  const [appointments, setAppointments] = useState(() =>
    loadFromStorage("med_appointments", initialAppointments),
  );
  const [medicalRecords, setMedicalRecords] = useState(() =>
    loadFromStorage("med_records", initialMedicalRecords),
  );

  useEffect(() => {
    localStorage.setItem("med_users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("med_clinics", JSON.stringify(clinics));
  }, [clinics]);

  useEffect(() => {
    localStorage.setItem("med_patients", JSON.stringify(patients));
  }, [patients]);

  useEffect(() => {
    localStorage.setItem("med_appointments", JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem("med_records", JSON.stringify(medicalRecords));
  }, [medicalRecords]);

  const allSpecialties = useMemo(() => {
    const doctorSpecs = users
      .filter((u) => u.role === "doctor" && u.specialty?.trim())
      .map((u) => u.specialty.trim());
    const clinicSpecs = clinics
      .filter((c) => c.type?.trim())
      .map((c) => c.type.trim());

    return Array.from(
      new Set([...CLINIC_TYPES, ...doctorSpecs, ...clinicSpecs]),
    );
  }, [users, clinics]);

  // --- Users & Accounts Actions ---
  const addUserAccount = (newAccount) => {
    const exists = users.some(
      (u) =>
        u.username.toLowerCase() === newAccount.username.trim().toLowerCase(),
    );
    if (exists) {
      return { success: false, error: "Username already exists" };
    }

    const created = {
      id: Date.now(),
      username: newAccount.username.trim(),
      password: newAccount.password || "123",
      name: newAccount.name.trim(),
      role: newAccount.role || "patient",
      specialty:
        newAccount.role === "doctor"
          ? (newAccount.specialty || CLINIC_TYPES[0]).trim()
          : "",
      phone: newAccount.phone || "",
      experience: newAccount.experience || "",
      consultationFee: newAccount.consultationFee || "",
      bio: newAccount.bio || "",
      workStart: newAccount.workStart || "09:00 AM",
      workEnd: newAccount.workEnd || "06:30 PM",
    };

    setUsers((prev) => [...prev, created]);

    if (created.role === "doctor") {
      setClinics((prev) => [
        ...prev,
        normalizeClinic({
          id: Date.now() + 2,
          type: created.specialty,
          name: `${created.name} Clinic`,
          ownerUsername: created.username,
          doctors: [
            {
              username: created.username,
              name: created.name,
              specialty: created.specialty,
            },
          ],
          doctorName: created.name,
          doctorUsername: created.username,
        }),
      ]);
    }

    if (created.role === "patient") {
      setPatients((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          name: created.name,
          age: Number(newAccount.age) || 25,
          phone: newAccount.phone || "0900000000",
          gender: newAccount.gender || "Male",
          username: created.username,
          bloodType: "—",
          allergies: "None",
          chronicConditions: "None",
        },
      ]);
    }

    return { success: true, user: created };
  };

  // تحديث ملف الطبيب ومزامنة اسمه وتخصصه في العيادات والمواعيد تلقائياً
  const updateDoctorProfile = (username, updatedFields) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.username === username ? { ...u, ...updatedFields } : u,
      ),
    );

    if (updatedFields.name || updatedFields.specialty) {
      setClinics((prev) =>
        prev.map((c) => {
          const updatedDoctors = (c.doctors || []).map((d) =>
            d.username === username
              ? {
                  ...d,
                  name: updatedFields.name || d.name,
                  specialty: updatedFields.specialty || d.specialty,
                }
              : d,
          );
          return normalizeClinic({
            ...c,
            doctors: updatedDoctors,
            doctorName:
              c.doctorUsername === username
                ? updatedFields.name || c.doctorName
                : c.doctorName,
          });
        }),
      );

      if (updatedFields.name) {
        setAppointments((prev) =>
          prev.map((app) =>
            app.doctorUsername === username
              ? { ...app, doctorName: updatedFields.name }
              : app,
          ),
        );
      }
    }
  };

  const deleteUserAccount = (id) => {
    const targetUser = users.find((u) => String(u.id) === String(id));
    setUsers((prev) => prev.filter((u) => String(u.id) !== String(id)));

    if (targetUser?.role === "doctor") {
      setClinics((prev) =>
        prev
          .map((c) => {
            const remaining = (c.doctors || []).filter(
              (d) => d.username !== targetUser.username,
            );
            if (remaining.length === 0) return null;
            return normalizeClinic({ ...c, doctors: remaining });
          })
          .filter(Boolean),
      );
    }
  };

  // --- Clinics Actions ---
  const addClinic = (clinic) => {
    const normalized = normalizeClinic({
      ...clinic,
      type: clinic.type.trim(),
      name: clinic.name.trim(),
      id: Date.now(),
    });
    setClinics((prev) => [...prev, normalized]);
  };

  const updateClinic = (id, updatedFields) => {
    setClinics((prev) =>
      prev.map((c) => {
        if (String(c.id) !== String(id)) return c;
        const merged = {
          ...c,
          ...updatedFields,
          type: updatedFields.type?.trim() || c.type,
          name: updatedFields.name?.trim() || c.name,
        };
        return normalizeClinic(merged);
      }),
    );

    if (updatedFields.name) {
      setAppointments((prev) =>
        prev.map((app) =>
          String(app.clinicId) === String(id)
            ? { ...app, clinicName: updatedFields.name.trim() }
            : app,
        ),
      );
    }
  };

  const deleteClinic = (id) => {
    setClinics((prev) => prev.filter((c) => String(c.id) !== String(id)));
  };

  // --- Patients Actions ---
  const addPatient = (patient) => {
    const generatedUsername =
      patient.username ||
      `${patient.name.toLowerCase().replace(/[^a-z0-9]/g, "") || "patient"}_${Date.now()
        .toString()
        .slice(-4)}`;

    setPatients((prev) => [
      ...prev,
      {
        ...patient,
        age: Number(patient.age),
        id: Date.now(),
        username: generatedUsername,
        bloodType: patient.bloodType || "—",
        allergies: patient.allergies || "None",
        chronicConditions: patient.chronicConditions || "None",
      },
    ]);
  };

  const updatePatient = (id, updatedFields) => {
    setPatients((prev) =>
      prev.map((p) =>
        String(p.id) === String(id)
          ? {
              ...p,
              ...updatedFields,
              age:
                updatedFields.age !== undefined
                  ? Number(updatedFields.age)
                  : p.age,
            }
          : p,
      ),
    );
  };

  const updatePatientMedicalInfo = (username, patientName, medicalFields) => {
    setPatients((prev) => {
      const exists = prev.some((p) => p.username === username);
      if (exists) {
        return prev.map((p) =>
          p.username === username ? { ...p, ...medicalFields } : p,
        );
      }
      return [
        ...prev,
        {
          id: Date.now(),
          name: patientName,
          username,
          age: 25,
          phone: "—",
          gender: "Male",
          ...medicalFields,
        },
      ];
    });
  };

  const deletePatient = (id) => {
    setPatients((prev) => prev.filter((p) => String(p.id) !== String(id)));
  };

  // --- Medical Records Actions ---
  const addMedicalRecord = (record) => {
    setMedicalRecords((prev) => [
      {
        ...record,
        id: Date.now(),
      },
      ...prev,
    ]);
  };

  const deleteMedicalRecord = (id) => {
    setMedicalRecords((prev) =>
      prev.filter((r) => String(r.id) !== String(id)),
    );
  };

  // --- Appointments Actions ---
  const addAppointment = (appointment) => {
    const isConflict = appointments.some(
      (app) =>
        app.status !== "Cancelled" &&
        app.date === appointment.date &&
        app.time === appointment.time &&
        app.doctorUsername === appointment.doctorUsername,
    );

    if (isConflict) {
      return { success: false, error: "SLOT_ALREADY_BOOKED" };
    }

    setAppointments((prev) => [
      ...prev,
      { ...appointment, id: Date.now(), status: "Pending", notes: "" },
    ]);
    return { success: true };
  };

  const updateAppointment = (id, updatedFields) => {
    const target = appointments.find((a) => String(a.id) === String(id));
    const nextStatus = updatedFields.status ?? target?.status;
    const nextDate = updatedFields.date ?? target?.date;
    const nextTime = updatedFields.time ?? target?.time;
    const nextDoctorUsername =
      updatedFields.doctorUsername ?? target?.doctorUsername;

    if (nextStatus !== "Cancelled") {
      const isConflict = appointments.some(
        (app) =>
          String(app.id) !== String(id) &&
          app.status !== "Cancelled" &&
          app.date === nextDate &&
          app.time === nextTime &&
          app.doctorUsername === nextDoctorUsername,
      );

      if (isConflict) {
        return { success: false, error: "SLOT_ALREADY_BOOKED" };
      }
    }

    setAppointments((prev) =>
      prev.map((app) =>
        String(app.id) === String(id) ? { ...app, ...updatedFields } : app,
      ),
    );
    return { success: true };
  };

  const updateAppointmentStatus = (id, status, notes = "") => {
    setAppointments((prev) =>
      prev.map((app) =>
        String(app.id) === String(id)
          ? { ...app, status, notes: notes !== "" ? notes : app.notes }
          : app,
      ),
    );
  };

  const deleteAppointment = (id) => {
    setAppointments((prev) =>
      prev.filter((app) => String(app.id) !== String(id)),
    );
  };

  return (
    <DataContext.Provider
      value={{
        users,
        clinics,
        patients,
        appointments,
        medicalRecords,
        allSpecialties,
        addUserAccount,
        updateDoctorProfile,
        deleteUserAccount,
        addClinic,
        updateClinic,
        deleteClinic,
        addPatient,
        updatePatient,
        updatePatientMedicalInfo,
        deletePatient,
        addMedicalRecord,
        deleteMedicalRecord,
        addAppointment,
        updateAppointment,
        updateAppointmentStatus,
        deleteAppointment,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
