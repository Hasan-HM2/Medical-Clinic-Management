import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ allowedRoles }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === "admin") return <Navigate to="/" replace />;
    if (user.role === "doctor") return <Navigate to="/doctor" replace />;
    if (user.role === "patient") return <Navigate to="/patient" replace />;
  }

  return <Outlet />;
}