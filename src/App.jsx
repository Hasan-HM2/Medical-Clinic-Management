import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "./components/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Clinics from "./pages/Clinics";
import Patients from "./pages/Patients";
import Appointments from "./pages/Appointments";
import DoctorDashboard from "./pages/DoctorDashboard";
import DoctorProfile from "./pages/DoctorProfile";
import PatientMedicalProfile from "./pages/PatientMedicalProfile";
import PatientPortal from "./pages/PatientPortal";
import Accounts from "./pages/Accounts";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* مسارات الآدمن */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/clinics" element={<Clinics />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/accounts" element={<Accounts />} />
          </Route>
        </Route>

        {/* مسارات الدكتور */}
        <Route element={<ProtectedRoute allowedRoles={["doctor"]} />}>
          <Route element={<MainLayout />}>
            <Route path="/doctor" element={<DoctorDashboard />} />
            <Route path="/doctor/profile" element={<DoctorProfile />} />
            <Route
              path="/doctor/patient/:username"
              element={<PatientMedicalProfile />}
            />
          </Route>
        </Route>

        {/* مسار المريض */}
        <Route element={<ProtectedRoute allowedRoles={["patient"]} />}>
          <Route element={<MainLayout />}>
            <Route path="/patient" element={<PatientPortal />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
