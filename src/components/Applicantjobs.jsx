import React, { useState, useEffect } from "react";
import { api } from "../api/mockapi";

export default function ApplicantJobs() {
  const [internships, setInternships] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", note: "" });
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const data = await api.listInternships();
      setInternships(data.sort((a, b) => b.timestamp - a.timestamp));
    };
    fetchData();
  }, []);

  const handleApply = async (e, internship) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.note.trim()) {
      alert("Please fill in all fields before applying.");
      return;
    }

    await api.createApplication({
      ...form,
      title: internship.title,
      companyName: internship.companyName,
      internshipId: internship.id,
    });

    alert(`Applied successfully for ${internship.title} at ${internship.companyName}!`);

    setForm({ name: "", email: "", note: "" });
    setSelectedJob(null);
  };

  return (
    <div className="applicant-page">
      <h2>Available Internships</h2>
      {internships.length === 0 && <p>No internships available right now.</p>}

      <ul>
        {internships.map((internship) => (
          <li key={internship.id} className="internship-card">
            <h3>{internship.title}</h3>
            <p><b>Company:</b> {internship.companyName}</p>
            <p><b>Location:</b> {internship.location}</p>
            <p>{internship.desc}</p>

            {selectedJob === internship.id ? (
              <form onSubmit={(e) => handleApply(e, internship)} className="apply-form">
                <input
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                  placeholder="Your Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <textarea
                  placeholder="Your Note or Message"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                />
                <button type="submit">Submit Application</button>
                <button type="button" onClick={() => setSelectedJob(null)}>
                  Cancel
                </button>
              </form>
            ) : (
              <button onClick={() => setSelectedJob(internship.id)}>Apply Now</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
