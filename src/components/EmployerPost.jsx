import React, { useState, useEffect } from "react";
import { api } from "../api/mockapi";

export default function EmployerPost() {
  const [internships, setInternships] = useState([]);
  const [apps, setApps] = useState([]);
  const [form, setForm] = useState({ title: "", desc: "", location: "" });
  const companyName = localStorage.getItem("company");

  const fetchInternships = async () => {
    const data = await api.listInternships();
    setInternships(data.filter((i) => i.companyName === companyName));
    const applied = await api.listApplicationsForEmployer(companyName);
    setApps(applied);
  };

  useEffect(() => {
    fetchInternships();
  }, []);

  const postJob = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.location.trim() || !form.desc.trim()) {
      alert("Please fill in all fields before posting the internship.");
      return;
    }

    await api.createInternship({ ...form, companyName });
    setForm({ title: "", desc: "", location: "" });
    fetchInternships();
    alert("Internship Posted!");
  };

  return (
    <div className="employer-dashboard">
      <h2>Welcome {companyName}</h2>
      <form onSubmit={postJob}>
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          placeholder="Location"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />
        <textarea
          placeholder="Description"
          value={form.desc}
          onChange={(e) => setForm({ ...form, desc: e.target.value })}
        />
        <button type="submit">Post Internship</button>
      </form>

      <h3>Your Internships</h3>
      <ul>
        {internships.map((i) => (
          <li key={i.id}>
            <strong>{i.title}</strong> ({i.location}) – {i.desc}
          </li>
        ))}
      </ul>

      <h3>Applications Received</h3>
      <ul>
        {apps.map((a) => (
          <li key={a.id}>
            <b>{a.name}</b> ({a.email}) applied for <b>{a.title}</b> – {a.note}
          </li>
        ))}
      </ul>
    </div>
  );
}
