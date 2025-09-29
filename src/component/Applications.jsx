import React, { useEffect, useState } from "react";

function Applications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/applications")
      .then((res) => res.json())
      .then((data) => setApplications(data))
      .catch((err) => console.error("Error fetching applications:", err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>📋 Submitted Applications</h2>
      {applications.length === 0 ? (
        <p>No applications found.</p>
      ) : (
        <table
          border="1"
          cellPadding="10"
          style={{ borderCollapse: "collapse", width: "100%" }}
        >
          <thead>
            <tr style={{ background: "#f2f2f2" }}>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Year of Passing</th>
              <th>Stream</th>
              <th>Course</th>
              <th>Agreed</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app, index) => (
              <tr key={index}>
                <td>{app.fullName}</td> {/* ✅ fixed */}
                <td>{app.email}</td>
                <td>{app.phone}</td>
                <td>{app.yop}</td>
                <td>{app.stream}</td>
                <td>{app.course}</td>
                <td>{app.agree ? "✅ Yes" : "❌ No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Applications;
