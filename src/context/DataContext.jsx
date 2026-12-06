import React, { createContext, useContext, useState, useEffect } from "react";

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
  },
  {
    id: 3,
    username: "dr_sara",
    password: "123",
    name: "Dr. Sara",
    role: "doctor",
    specialty: "Dental (أسنان)",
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
    doctorName: "Dr. Ahmad",
    doctorUsername: "dr_ahmad",
  },
  {
    id: 2,
    type: "Dental (أسنان)",
    name: "Al-Shifa Dental Center",
    doctorName: "Dr. Sara",
    doctorUsername: "dr_sara",
  },
  {
    id: 3,
    type: "Dental (أسنان)",
    name: "Smile Care Clinic",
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
  },
  {
    id: 2,
    name: "Lina Hasan",
    age: 24,
    phone: "0987654321",
    gender: "Female",
    username: "patient2",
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
    time: "10:00",
    status: "Pending",
    notes: "",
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

export const DataProvider = ({ children }) => {
  const [users, setUsers] = useState(() =>
    loadFromStorage("med_users", initialUsers),
  );
  const [clinics, setClinics] = useState(() =>
    loadFromStorage("med_clinics", initialClinics),
  );
  const [patients, setPatients] = useState(() =>
    loadFromStorage("med_patients", initialPatients),
  );
  const [appointments, setAppointments] = useState(() =>
    loadFromStorage("med_appointments", initialAppointments),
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
      specialty: newAccount.specialty || "",
    };

    setUsers((prev) => [...prev, created]);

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
        },
      ]);
    }

    return { success: true, user: created };
  };

  const deleteUserAccount = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  // --- Clinics Actions ---
  const addClinic = (clinic) => {
    setClinics((prev) => [...prev, { ...clinic, id: Date.now() }]);
  };

  const updateClinic = (id, updatedFields) => {
    setClinics((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updatedFields } : c)),
    );
  };

  const deleteClinic = (id) => {
    setClinics((prev) => prev.filter((c) => c.id !== id));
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
      },
    ]);
  };

  const updatePatient = (id, updatedFields) => {
    setPatients((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, ...updatedFields, age: Number(updatedFields.age) }
          : p,
      ),
    );
  };

  const deletePatient = (id) => {
    setPatients((prev) => prev.filter((p) => p.id !== id));
  };

  // --- Appointments Actions ---
  const addAppointment = (appointment) => {
    setAppointments((prev) => [
      ...prev,
      { ...appointment, id: Date.now(), status: "Pending", notes: "" },
    ]);
  };

  const updateAppointment = (id, updatedFields) => {
    setAppointments((prev) =>
      prev.map((app) => (app.id === id ? { ...app, ...updatedFields } : app)),
    );
  };

  const updateAppointmentStatus = (id, status, notes = "") => {
    setAppointments((prev) =>
      prev.map((app) =>
        app.id === id
          ? { ...app, status, notes: notes !== "" ? notes : app.notes }
          : app,
      ),
    );
  };

  const deleteAppointment = (id) => {
    setAppointments((prev) => prev.filter((app) => app.id !== id));
  };

  return (
    <DataContext.Provider
      value={{
        users,
        clinics,
        patients,
        appointments,
        addUserAccount,
        deleteUserAccount,
        addClinic,
        updateClinic,
        deleteClinic,
        addPatient,
        updatePatient,
        deletePatient,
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
