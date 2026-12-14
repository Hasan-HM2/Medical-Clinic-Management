# MediCenter — Medical Clinic Management System

A bilingual (**Arabic / English**) medical clinic management web application built with **React**, **Vite**, and **Material UI**, featuring full RTL/LTR support and role-based access control.

🔗 **Live Demo:** [Medical Clinic Management](https://medical-clinic-management-eight.vercel.app/login)

---

## Key Features

- **Role-Based Access Control (RBAC):**
  - **System Admin:** Full oversight of clinics, doctors, patients, appointments, and system accounts, with the ability to grant or revoke clinic admin privileges.
  - **Clinic Admin (Hybrid Doctor + Admin):** Scoped management restricted strictly to their assigned/owned clinics, appointments, and patients.
  - **Doctor Portal:** Daily schedule view, appointment status management, doctor profile customization (working hours, consultation fee, bio), and patient medical records.
  - **Patient Portal:** Self-service appointment booking with real-time slot conflict prevention, personal profile management, and medical history view.
- **Electronic Medical Records (EMR):** Vital medical info (blood type, allergies, chronic conditions), visit diagnoses, prescriptions, and clinical notes.
- **Printable PDF Reports:** One-click clean A4 printable medical file export supporting both Arabic (RTL) and English (LTR).
- **Bilingual UI (AR / EN):** Instant language and direction switching across all screens.

---

## Demo Accounts

All demo accounts use the password: **`123`**

| Role | Username | Password |
| :--- | :--- | :--- |
| **System Admin** | `admin` | `123` |
| **Doctor (Cardiology)** | `dr_ahmad` | `123` |
| **Doctor (Dental)** | `dr_sara` | `123` |
| **Patient** | `patient1` | `123` |

---

## Tech Stack

- **Frontend:** React, Vite, React Router
- **UI Library:** Material UI (MUI), Emotion
- **State & Storage:** React Context API, `localStorage` persistence

---
