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
import PatientProfile from "./pages/PatientProfile";
import Accounts from "./pages/Accounts";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* مسارات إدارة النظام والعيادات (متاحة للآدمن العام + مدير العيادة ضمن نطاق عياداته) */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/clinics" element={<Clinics />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/appointments" element={<Appointments />} />
          </Route>
        </Route>

        {/* مسار إدارة الحسابات العامة (حصري للآدمن العام فقط) */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]} strict />}>
          <Route element={<MainLayout />}>
            <Route path="/accounts" element={<Accounts />} />
          </Route>
        </Route>

        {/* مسارات الدكتور */}
        <Route element={<ProtectedRoute allowedRoles={["doctor"]} />}>
          <Route element={<MainLayout />}>
            <Route path="/doctor" element={<DoctorDashboard />} />
            <Route path="/doctor/profile" element={<DoctorProfile />} />
          </Route>
        </Route>

        {/* مسار الملف الطبي للمريض (متاح للطبيب وللآدمن) */}
        <Route element={<ProtectedRoute allowedRoles={["doctor", "admin"]} />}>
          <Route element={<MainLayout />}>
            <Route
              path="/doctor/patient/:username"
              element={<PatientMedicalProfile />}
            />
          </Route>
        </Route>

        {/* مسارات المريض */}
        <Route element={<ProtectedRoute allowedRoles={["patient"]} />}>
          <Route element={<MainLayout />}>
            <Route path="/patient" element={<PatientPortal />} />
            <Route path="/patient/profile" element={<PatientProfile />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
