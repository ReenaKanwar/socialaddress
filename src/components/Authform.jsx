import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Authform() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("applicant");
  const [company, setCompany] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("token", "fake-token");
    localStorage.setItem("role", role);
    localStorage.setItem("email", email);
    if (role === "employer") localStorage.setItem("company", company);
    navigate(role === "employer" ? "/employer" : "/applicant");
  };

  return (
    <div className="auth-form">
      <h2>Login / Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="applicant">Applicant</option>
          <option value="employer">Employer</option>
        </select>

        {role === "employer" && (
          <input
            placeholder="Company Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
          />
        )}
        <button type="submit">Continue</button>
      </form>
    </div>
  );
}
