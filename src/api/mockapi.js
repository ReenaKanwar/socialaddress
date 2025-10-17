let internships = JSON.parse(localStorage.getItem("internships") || "[]");
let applications = JSON.parse(localStorage.getItem("applications") || "[]");

const save = () => {
  localStorage.setItem("internships", JSON.stringify(internships));
  localStorage.setItem("applications", JSON.stringify(applications));
};

export const api = {
  createInternship: async (data) => {
    const newInternship = { id: Date.now(), createdAt: new Date().toISOString(), ...data };
    internships.unshift(newInternship);
    save();
    return newInternship;
  },

  listInternships: async () => {
    internships.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return internships;
  },

  applyInternship: async (data) => {
    const exists = applications.some(
      (a) => a.jobId === data.jobId && a.email === data.email
    );
    if (exists) return { ok: false, message: "Already applied" };
    const newApp = { id: Date.now(), createdAt: new Date().toISOString(), ...data };
    applications.push(newApp);
    save();
    return { ok: true };
  },

  listApplicationsForEmployer: async (companyName) =>
    applications.filter((a) => a.companyName === companyName),
};
