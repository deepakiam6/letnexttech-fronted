import React from "react";
import AdminExportButton from "../component/AdminExportButton"; // ✅ import button

const AdminPage = () => {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Admin Dashboard</h1>
      <p>Click the button below to download all applications as Excel:</p>
      <AdminExportButton />
    </div>
  );
};

export default AdminPage;
