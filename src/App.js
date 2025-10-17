import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Authform from "./components/Authform";
import EmployerPost from "./components/EmployerPost";
import ApplicantJobs from "./components/Applicantjobs";
import ProjectRoute from "./components/ProjectRoute";
import "./App.css";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Authform />} />
        <Route
          path="/employer"
          element={
            <ProjectRoute allow="employer">
              <EmployerPost />
            </ProjectRoute>
          }
        />
        <Route
          path="/applicant"
          element={
            <ProjectRoute allow="applicant">
              <ApplicantJobs />
            </ProjectRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
