import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

// Layouts & Protected Route
import MainLayout from "./components/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Appointments from "./pages/Appointments";

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* المسارات العامة (متاحة للجميع) */}
                    <Route path="/login" element={<Login />} />
					<Route path="/signup" element={<SignUp />} />

                    {/* المسارات المحمية (لا يمكن دخولها بدون تسجيل دخول) */}
                    <Route element={<ProtectedRoute />}>
                        <Route element={<MainLayout />}>
                            {/* تحويل المسار الفارغ تلقائياً إلى الـ Dashboard */}
                            <Route path="/" element={<Navigate to="/dashboard" replace />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/patients" element={<Patients />} />
                            <Route path="/appointments" element={<Appointments />} />
                        </Route>
                    </Route>

                    {/* في حال كتابة مسار خاطئ */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;