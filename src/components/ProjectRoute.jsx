import React from "react";
import { Navigate } from "react-router-dom";

export default function ProjectRoute({ allow, children }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) return <Navigate to="/" replace />;
  if (allow && role !== allow) return <Navigate to="/" replace />;
  return children;
}
